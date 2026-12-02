// Campaign records extend the Forge JSON without replacing its rules engine.
function campaignBalance() {
  return numberValue(state.lifeforce) + experienceLifeforce() - advancementLifeforceSpent();
}
function campaignCustomSpent() {
  return (state.campaign?.items || []).reduce((sum, item) => sum + item.lfCost, 0);
}
function beginCampaign() {
  if (state.campaign) return;
  const balance = campaignBalance();
  (state.advancements || []).filter(item => item.purchased).forEach(item => { item.campaignPaidLf = numberValue(item.lfCost); });
  state.campaign = { version: 1, session: '', date: new Date().toLocaleDateString('en-CA'), items: [], log: [] };
  state.rerollsUsed = 0;
  state.characterCompleted = true;
  state.advancementUnlocked = true;
  state.creationSnapshot ||= createCreationSnapshot();
  campaignRecord('Opening balance', balance, 'Imported character', 'Existing LF and previous purchases are included in this opening balance.');
}
function campaignRecord(kind, change, label, notes = '') {
  state.campaign.log.push({ id: crypto.randomUUID(), timestamp: new Date().toISOString(), date: state.campaign.date,
    session: state.campaign.session, kind, label, notes, change, balance: campaignBalance(), popularity: state.popularity ?? null, glory: state.glory ?? null });
}
function campaignAmount(value) {
  const amount = Number(value);
  if (String(value).trim() === '' || !Number.isSafeInteger(amount) || amount < 0) throw Error('Enter a non-negative whole LF amount.');
  return amount;
}
function campaignRequireSession() {
  if (!state.campaign?.session?.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(state.campaign.date)) throw Error('Enter a session name and date first.');
}
function campaignAward(value, notes) {
  campaignRequireSession();
  const amount = campaignAmount(value);
  if (!Number.isSafeInteger(numberValue(state.lifeforce) + amount)) throw Error('LF total is too large.');
  state.lifeforce = numberValue(state.lifeforce) + amount;
  campaignRecord('Post-game award', amount, 'Session LF earned', notes);
}
function campaignRecordSession(awardsValue, totalValue, popularityValue, notes, gloryValue = state.glory) {
  campaignRequireSession();
  const awards = campaignAmount(awardsValue);
  const total = campaignAmount(totalValue);
  const popularity = Number(popularityValue);
  if (String(popularityValue).trim() === '' || !Number.isSafeInteger(popularity)) throw Error('Enter a whole number for Current Popularity.');
  const glory = Number(gloryValue);
  if (String(gloryValue).trim() === "" || !Number.isSafeInteger(glory) || glory < 0) throw Error("Enter a non-negative whole number for Current Glory.");
  const before = campaignBalance();
  const adjustment = total - before - awards;
  const newBase = numberValue(state.lifeforce) + awards + adjustment;
  if (![before + awards, adjustment, newBase, numberValue(state.lifeforce) + awards].every(Number.isSafeInteger)) throw Error('LF total is too large.');
  state.popularity = popularity;
  state.glory = glory;
  campaignAward(awards, notes);
  if (adjustment !== 0) {
    state.lifeforce = newBase;
    campaignRecord('Session LF adjustment', adjustment, adjustment < 0 ? 'LF spent during play / balance correction' : 'Post-game balance correction');
  }
  campaignRecord('Post-game total', 0, 'LF available', notes);
}

function campaignBuyCustom(name, description, effects, value) {
  campaignRequireSession();
  const cost = campaignAmount(value);
  if (!name.trim()) throw Error('Enter an item or upgrade name.');
  if (cost > campaignBalance()) throw Error('This purchase exceeds available LF.');
  state.campaign.items.push({ id: crypto.randomUUID(), name: name.trim(), description, effects, lfCost: cost,
    session: state.campaign.session, date: state.campaign.date });
  campaignRecord('Manual purchase', -cost, name.trim(), [description, effects].filter(Boolean).join(' — '));
}
function campaignRemoveCustom(index) {
  campaignRequireSession();
  const item = state.campaign.items[index];
  if (!item || item.removedAt) return false;
  item.removedAt = new Date().toISOString();
  item.removedSession = state.campaign.session;
  item.removedDate = state.campaign.date;
  campaignRecord('Manual item removed', 0, item.name, 'Removed from inventory; no LF refund.');
  return true;
}

function campaignBeforePurchase(item) {
  if (item.name === "Ship Experience" && experienceAmount("Ship Experience") + numberValue(item.amount) > 4) {
    alert("Ship Experience cannot exceed level 4. Current level: " + experienceAmount("Ship Experience") + ". Reduce the purchase amount.");
    return false;
  }
  if (!state.campaign) return true;
  try {
    campaignRequireSession();
    const cost = campaignAmount(item.lfCost);
    if (cost > campaignBalance()) throw Error('This purchase exceeds available LF.');
    return true;
  } catch (error) { alert(error.message); return false; }
}
function validateCampaign(character) {
  const c = character.campaign;
  if (!c) return;
  if (c.version !== 1 || !Array.isArray(c.items) || !Array.isArray(c.log) || typeof c.session !== 'string' || typeof c.date !== 'string') throw Error('Invalid campaign data.');
  c.items.forEach(item => { if (typeof item.lfCost !== "number") throw Error("Invalid LF cost."); campaignAmount(item.lfCost); if (typeof item.name !== 'string') throw Error('Invalid custom item.'); });
  c.log.forEach(entry => { if (!Number.isSafeInteger(entry.change) || !Number.isSafeInteger(entry.balance)) throw Error('Invalid LF log.'); });
}
function renderCampaign() {
  let panel = document.querySelector('#campaignPanel');
  if (!panel) {
    panel = document.createElement('section');
    panel.id = 'campaignPanel';
    panel.className = 'panel';
    const formElement = document.querySelector('#characterForm');
    const workspace = document.createElement('div');
    workspace.style.minWidth = '0';
    formElement.before(workspace);
    workspace.append(panel, formElement);
    panel.innerHTML = '<h2>Character Advancement</h2><p id="campaignIntro">Import or complete a character, then select Finalize in the header to continue with LF awards and purchases.</p><div id="campaignControls" hidden><p>Creation is locked. Standard upgrades use the Forge rules. Manual effects are recorded as notes.</p><div class="campaign-grid"><label>Session / purchasing session<input id="campaignSession" placeholder="Session 4 — Return to Iacon"></label><label>Session date<input id="campaignDate" type="date"></label></div><h3>Game session totals</h3><p>Game Awards add LF. Set Post-game Total to the LF available after awards and any LF spent during play.</p><div class="campaign-grid"><label>Game Awards (LF)<input id="campaignAward" type="number" min="0" step="1" value="0"></label><label>Post-game Total (LF available)<input id="campaignPostTotal" type="number" min="0" step="1" data-spinner="false"></label><label>Current Popularity<input id="campaignPopularity" type="number" step="1" data-spinner="false"></label><label>Current Glory<input id="campaignGlory" type="number" min="0" step="1" data-spinner="false"></label><label>Session notes<input id="campaignNotes"></label></div><button type="button" id="recordAward">Record game session</button><button type="button" id="standardPurchase">Standard LF upgrades</button><h3>Manual item or upgrade</h3><div class="campaign-grid"><label>Name<input id="customName"></label><label>Total LF cost<input id="customCost" type="number" min="0" step="1" value="0"></label><label>Description<textarea id="customDescription"></textarea></label><label>Effects / non-standard details<textarea id="customEffects"></textarea></label></div><button type="button" id="buyCustom">Purchase manual item</button><div id="campaignItems"></div><h3>LF ledger</h3><p>Each entry preserves its session and balance. Save or export JSON to keep your history.</p><div class="campaign-scroll"><table><thead><tr><th>Date / session</th><th>Activity</th><th>LF change</th><th>LF after</th></tr></thead><tbody id="campaignLog"></tbody></table></div></div>';
    const value = id => document.getElementById(id).value;
    const action = fn => { try { collectRows(); fn(); render(true, true); saveCurrent(); } catch(error) { alert(error.message); } };
    document.querySelector('#campaignSession').onchange = event => { state.campaign.session = event.target.value.trim(); };
    document.querySelector('#campaignDate').onchange = event => { state.campaign.date = event.target.value; };
    document.querySelector('#campaignPostTotal').oninput = event => { event.target.dataset.edited = 'true'; };
    document.querySelector('#campaignGlory').oninput = event => { event.target.dataset.edited = 'true'; };
    document.querySelector('#campaignPopularity').oninput = event => { event.target.dataset.edited = 'true'; };
    document.querySelector('#campaignAward').oninput = () => {
      const total = document.querySelector('#campaignPostTotal');
      if (total.dataset.edited !== 'true') total.value = campaignBalance() + numberValue(value('campaignAward'));
    };
    document.querySelector('#recordAward').onclick = () => action(() => {
      campaignRecordSession(value('campaignAward'), value('campaignPostTotal'), value('campaignPopularity'), value('campaignNotes'), value('campaignGlory'));
      delete document.querySelector('#campaignPostTotal').dataset.edited;
      delete document.querySelector('#campaignPopularity').dataset.edited;
    delete document.querySelector('#campaignGlory').dataset.edited;
      document.querySelector('#campaignAward').value = '0';
      document.querySelector('#campaignNotes').value = '';
    });
    document.querySelector('#standardPurchase').onclick = () => { setTab('advancements'); document.querySelector('[data-panel="advancements"]').scrollIntoView({ behavior: 'smooth' }); };
    document.querySelector('#buyCustom').onclick = () => action(() => {
      campaignBuyCustom(value('customName'), value('customDescription'), value('customEffects'), value('customCost'));
      ['customName','customDescription','customEffects'].forEach(id => document.getElementById(id).value = '');
      document.querySelector('#customCost').value = '0';
    });
  }
  const active = Boolean(state.campaign);
  document.querySelector('#campaignIntro').hidden = active;
  document.querySelector('#campaignControls').hidden = !active;
  document.querySelector('#characterCompleted').disabled = active;
  field('rerollsUsed').disabled = active;
  updateNumberSpinner(field('rerollsUsed'));
  document.querySelector('#convertCpToLf').hidden = active;
  document.querySelector('.app-header h1').textContent = active ? 'Character Advancement' : 'Character Forge';
  if (panel.dataset.characterId !== state.id) {
    panel.dataset.characterId = state.id;
    document.querySelector('#campaignAward').value = '0';
    document.querySelector('#campaignNotes').value = '';
    delete document.querySelector('#campaignPostTotal').dataset.edited;
    delete document.querySelector('#campaignPopularity').dataset.edited;
    delete document.querySelector('#campaignGlory').dataset.edited;
  }
  if (!active) return;
  const postTotal = document.querySelector('#campaignPostTotal');
  if (postTotal.dataset.edited !== 'true') postTotal.value = campaignBalance() + numberValue(document.querySelector('#campaignAward').value);
  const glory = document.querySelector('#campaignGlory');
  if (glory.dataset.edited !== 'true') glory.value = state.glory ?? 0;
  const popularity = document.querySelector('#campaignPopularity');
  if (popularity.dataset.edited !== 'true') popularity.value = state.popularity ?? 0;
  field('lifeforce').readOnly = true;
  updateNumberSpinner(field('lifeforce'));
  document.querySelector('#campaignSession').value = state.campaign.session;
  document.querySelector('#campaignDate').value = state.campaign.date;
  const safe = value => escapeHtml(value ?? '');
  document.querySelector('#campaignLog').innerHTML = state.campaign.log.map(entry => '<tr><td>'+safe(entry.date)+'<br>'+safe(entry.session)+'</td><td><strong>'+safe(entry.kind)+': '+safe(entry.label)+'</strong><br>'+safe(entry.notes)+(entry.popularity == null ? '' : '<br>Popularity: '+safe(entry.popularity))+(entry.glory == null ? '' : '<br>Glory: '+safe(entry.glory))+'</td><td>'+safe(entry.change)+'</td><td>'+safe(entry.balance)+'</td></tr>').join('');
  const items = document.querySelector('#campaignItems');
  items.replaceChildren();
  state.campaign.items.forEach((item, index) => {
    if (item.removedAt) return;
    const row = document.createElement('div');
    const details = document.createElement('p');
    details.innerHTML = '<strong>'+safe(item.name)+' — '+safe(item.lfCost)+' LF</strong><br>'+safe(item.description)+'<br>'+safe(item.effects);
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'remove-manual-item';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', 'Remove ' + item.name);
    remove.title = 'Remove from inventory without refunding LF.';
    remove.onclick = () => {
      try {
        collectRows();
        if (!campaignRemoveCustom(index)) return;
        render(true, true);
        saveCurrent();
      } catch (error) { alert(error.message); }
    };
    row.append(details, remove);
    items.append(row);
  });
}

function abandonPowerRerolls(index) {
  if (finalizedPowerLocked(state.powers?.[index])) return;
  collectRows();
  const purchase = powerRerollPurchase(state.powers[index]);
  if (!purchase || powerRerollsRemaining(state.powers[index]) <= 0) return;
  purchase.additionalRerollsAbandoned = true;
  render(true, true);
  saveCurrent();
}

function finalizeCharacter() {
  if (state.finalizedAt) return;
  collectRows();
  state = recalculateCharacterState(state);
  const beforeFinalization = structuredClone(state);
  state.finalizedAt = new Date().toISOString();
  prepareFinalizedAdvancement(state);
  if (!saveCurrent()) {
    state = beforeFinalization;
    render(true, true);
    alert("Finalization could not be saved. The character remains unlocked. Export a JSON backup and retry saving.");
    return;
  }
  render(true, true);
}

function renderFinalization() {
  let button = document.querySelector('#finalizeCharacter');
  if (!button) {
    button = document.createElement('button');
    button.id = 'finalizeCharacter';
    button.type = 'button';
    button.onclick = finalizeCharacter;
    document.querySelector('#saveCharacter').after(button);
  }
  const locked = Boolean(state.finalizedAt);
  button.textContent = locked ? 'Finalized — Advancement Only' : 'Finalize';
  button.disabled = locked;
  button.title = locked ? 'Original build locked. Continue with LF advancement purchases.' : 'Save and lock the original build; continue in advancement mode.';
  if (!locked) return;
  document.querySelectorAll('#characterForm input, #characterForm select, #characterForm textarea, #characterForm button:not(.tab), #convertCpToLf, #characterCompleted').forEach(control => {
    if (control.closest('[data-type="advancements"]') || control.matches('[data-add="advancements"]')) return;
    const powerRow = control.closest('[data-type="powers"]');
    if (powerRow && !finalizedPowerLocked(state.powers[Number(powerRow.dataset.index)]) && !control.matches('.remove-row')) return;
    if (!control.disabled) { control.dataset.finalizeDisabled = 'true'; control.disabled = true; }
  });
}

// Finalization locks the existing build; subsequent purchases stay usable.
function finalizedPowerLocked(item) {
  if (!state.finalizedAt) return false;
  return !item?.advancementPurchased || !item.advancementSource || !Array.isArray(state.finalizedPowerSources) || state.finalizedPowerSources.includes(item.advancementSource);
}

function prepareFinalizedAdvancement(character) {
  if (!character.finalizedAt) return character;
  const previous = state;
  try {
    state = character;
    if (!Array.isArray(state.finalizedPowerSources)) {
      state.finalizedPowerSources = (state.powers || []).map(item => item.advancementSource).filter(Boolean);
    }
    beginCampaign();
    state.characterCompleted = true;
    state.advancementUnlocked = true;
    state.rerollsUsed = 0;
    return state;
  } finally { state = previous; }
}
