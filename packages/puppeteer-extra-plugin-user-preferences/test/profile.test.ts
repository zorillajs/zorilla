import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import UserDataDir from '@zorilla/puppeteer-extra-plugin-user-data-dir';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import UserPreferences from '../src/index.js';

let userDataDir: string;
let file: string;

beforeEach(async () => {
  userDataDir = await mkdtemp(join(tmpdir(), 'zorilla-preferences-'));
  await mkdir(join(userDataDir, 'Default'));
  file = join(userDataDir, 'Default', 'Preferences');
});

afterEach(async () => {
  await rm(userDataDir, { recursive: true, force: true });
});

async function applyPreferences() {
  const prefs = UserPreferences({
    userPrefs: { webkit: { webprefs: { default_font_size: 22 } } },
  });
  prefs.getDataFromPlugins = vi.fn().mockReturnValue([]);
  await prefs.beforeLaunch({ userDataDir });
  const dir = UserDataDir();
  dir.getDataFromPlugins = vi.fn().mockReturnValue(prefs.data);
  await dir.beforeLaunch({ userDataDir });
}

test('retains existing Chrome settings across launches with a reused profile', async () => {
  const saved = {
    bookmark_bar: { show_on_all_tabs: true },
    webkit: { webprefs: { minimum_font_size: 10, default_font_size: 16 } },
  };
  await writeFile(file, JSON.stringify(saved));
  for (let launch = 0; launch < 2; launch++) {
    await applyPreferences();
    expect(JSON.parse(await readFile(file, 'utf8'))).toEqual({
      ...saved,
      webkit: { webprefs: { minimum_font_size: 10, default_font_size: 22 } },
    });
  }
});
