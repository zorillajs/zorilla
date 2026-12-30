import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { addExtra } from '@zorilla/puppeteer-extra';
import { PuppeteerExtraPlugin } from '@zorilla/puppeteer-extra-plugin';
import UserDataDir from '@zorilla/puppeteer-extra-plugin-user-data-dir';
import puppeteer from 'puppeteer';
import { expect, test, vi } from 'vitest';
import UserPreferences from '../src/index.js';

class Languages extends PuppeteerExtraPlugin {
  selected = 'en-US';

  override get name() {
    return 'languages';
  }

  override get data() {
    return [
      {
        name: 'userPreferences',
        value: {
          intl: {
            accept_languages: 'en-US,en',
            selected_languages: this.selected,
          },
        },
      },
    ];
  }
}

test.each([
  'writer first',
  'preferences first',
  'auto-loaded writer',
])('writes current preferences on every launch with %s', async order => {
  const dir = await mkdtemp(join(tmpdir(), 'zorilla-prefs-'));
  const languages = new Languages();
  const browser = addExtra(puppeteer);
  const stop = new Error('stop after launch hooks');
  const launch = vi.spyOn(puppeteer, 'launch').mockRejectedValue(stop);
  try {
    if (order === 'writer first') browser.use(UserDataDir());
    browser.use(
      UserPreferences({ userPrefs: { intl: { accept_languages: 'fr-FR,fr' } } })
    );
    if (order === 'preferences first') browser.use(UserDataDir());
    browser.use(languages);

    for (const selected of ['en-US', 'de-DE']) {
      languages.selected = selected;
      const userDataDir = join(dir, selected);
      await expect(browser.launch({ userDataDir })).rejects.toBe(stop);
      const file = await readFile(
        join(userDataDir, 'Default', 'Preferences'),
        'utf8'
      );
      expect(JSON.parse(file)).toEqual({
        intl: { accept_languages: 'fr-FR,fr', selected_languages: selected },
      });
    }
  } finally {
    launch.mockRestore();
    await rm(dir, { recursive: true, force: true });
  }
});
