import {
  type PluginData,
  type PluginDependencies,
  type PluginRequirements,
  PuppeteerExtraPlugin,
} from '@zorilla/puppeteer-extra-plugin';
import merge from 'deepmerge';

/**
 * Represents a deeply nested preference value structure.
 * Chrome preferences can be primitives or nested objects.
 */
type PreferenceValue =
  | string
  | number
  | boolean
  | null
  | PreferenceValue[]
  | { [key: string]: PreferenceValue };

interface PluginOptions {
  userPrefs?: Record<string, PreferenceValue>;
  [key: string]: unknown;
}

/**
 * Launch puppeteer with arbitrary user preferences.
 *
 * The user defined preferences will be merged with preferences set by other plugins.
 * Plugins can add user preferences by exposing a data entry with the name `userPreferences`.
 *
 * Overview:
 * https://source.chromium.org/chromium/chromium/src/+/main:chrome/common/pref_names.cc
 *
 * @param {Object} opts - Options
 * @param {Object} [opts.userPrefs={}] - An object containing the preferences.
 *
 * @example
 * import puppeteer from '@zorilla/puppeteer-extra'
 * import userPreferencesPlugin from '@zorilla/puppeteer-extra-plugin-user-preferences'
 * puppeteer.use(userPreferencesPlugin({userPrefs: {
 *   webkit: {
 *     webprefs: {
 *       default_font_size: 22
 *     }
 *   }
 * }}))
 * const browser = await puppeteer.launch()
 */
class Plugin extends PuppeteerExtraPlugin {
  constructor(opts: PluginOptions = {}) {
    super(opts);
  }

  override get name(): string {
    return 'user-preferences';
  }

  override get defaults(): Required<PluginOptions> {
    return {
      userPrefs: {},
    };
  }

  override get requirements(): PluginRequirements {
    return new Set(['dataFromPlugins']);
  }

  override get dependencies(): PluginDependencies {
    return new Set(['@zorilla/puppeteer-extra-plugin-user-data-dir']);
  }

  override get data() {
    // The registry enumerates every plugin's data before filtering by name.
    // Defer the nested lookup until the profile writer reads this entry.
    const plugin = this;
    return [
      {
        name: 'userDataDirFile',
        get value() {
          return {
            target: 'Profile',
            file: 'Preferences',
            contents: JSON.stringify(plugin.combinedPrefs, null, 2),
          };
        },
      },
    ] satisfies PluginData[];
  }

  get combinedPrefs(): Record<string, PreferenceValue> {
    const opts = this.opts as Required<PluginOptions>;
    const contributed = merge.all<Record<string, PreferenceValue>>(
      this.getDataFromPlugins('userPreferences').map(
        d => d.value as Record<string, PreferenceValue>
      )
    );
    return merge(contributed, opts.userPrefs, {
      // Keep the original user-first list order while letting user scalars win.
      arrayMerge: (plugins, user) => structuredClone([...user, ...plugins]),
    });
  }
}

export default function (pluginConfig?: PluginOptions): Plugin {
  return new Plugin(pluginConfig);
}
