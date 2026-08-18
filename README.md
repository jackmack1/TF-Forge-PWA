# Transformers Character Forge PWA

This repository is the GitHub Pages package for Transformers Character Forge.

It is a static, offline-first Progressive Web App. On iPad, open the GitHub Pages URL in Safari, use Share, then choose Add to Home Screen.

Characters are stored locally on the device using browser app storage. They stay on the iPad for normal use, but users should export JSON backups before clearing Safari website data, changing the Pages URL, or removing the Home Screen app.

## GitHub Pages

Publish from the `main` branch root.

The expected Pages URL format is:

```text
https://<github-user>.github.io/<repo-name>/
```

Use a stable repo name before sharing the app. The URL origin/path is part of how the iPad keeps the PWA and its local data associated.

## Publish

Create an empty public GitHub repository named `TF-Forge-PWA`, then run:

```powershell
.\publish-github-pages.ps1
```
