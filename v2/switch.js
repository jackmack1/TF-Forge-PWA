// Reuse the other Forge tab without reloading an unfinished character.
(() => {
  const link = document.querySelector('.version-switch');
  const directory = url => new URL('.', url).href;
  let other = window.opener;
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    try {
      if (other && !other.closed && directory(other.location.href) === directory(link.href) &&
          other.document.querySelector('.version-switch')) {
        other.focus();
        event.preventDefault();
        return;
      }
    } catch { /* The other tab may have navigated to another origin. */ }
    other = window.open(link.href, '_blank');
    if (other) event.preventDefault();
  });
})();
