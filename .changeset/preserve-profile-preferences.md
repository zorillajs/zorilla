---
'@zorilla/puppeteer-extra-plugin-user-preferences': patch
'@zorilla/puppeteer-extra-plugin-user-data-dir': patch
---

Preserve existing Chrome profile preferences when applying user and plugin settings. Configured values override saved values while unrelated settings and nested keys are retained across launches.
