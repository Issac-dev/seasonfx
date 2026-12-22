
import { readConfig } from "./config";
import { mountThemes } from "./mount";
import { destroy } from "./cleanup";

const VERSION = "1.1.0";

const installationScript = document.currentScript;
const config = readConfig(installationScript);

const api = {
  version: VERSION,

  destroy,

  getConfig() {
    return config
      ? {
          ...config,
          themes: [...config.themes],
          effects: [...config.effects]
        }
      : null;
  }
};

window.SeasonFX = api;

if (config && config.enabled) {
  if (document.body) {
    mountThemes(config);
  } else {
    document.addEventListener(
      "DOMContentLoaded",
      () => mountThemes(config),
      { once: true }
    );
  }
}

console.info(`[SeasonFX] Core v${VERSION} loaded.`);
