# خمسة Khamsa
Arabic-first prayer, Quran and habit tracker.

## Publish on GitHub Pages
1. Create a public repository named `khamsa`.
2. Upload everything inside this folder (index.html must be at the top level).
3. Settings → Pages → Deploy from a branch → `main`, `/ (root)`.
4. Open `https://YOUR-USERNAME.github.io/khamsa/`.

On each release, raise the number in `SHELL` in sw.js.

## Security notes
- Family sync uses a public MQTT relay (broker.hivemq.com). Messages are encrypted with the family code, but this is not an account system: anyone with the code can read, change or delete family data, and members cannot be revoked. Delivery and retention are not guaranteed.
- Personal data is stored unencrypted in this browser.
- GitHub Pages sites of one account share browser storage.
- The sync library loads from jsDelivr without an integrity check.
