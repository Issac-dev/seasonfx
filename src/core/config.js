
export function readConfig(script) {
  if (!script) {
    console.error("[SeasonFX] Unable to locate installation script.");
    return null;
  }

  const themesAttribute = script.dataset.themes || script.dataset.theme;

  const themes = themesAttribute
    ? [...new Set(
        themesAttribute
          .split(",")
          .map(theme => theme.trim().toLowerCase())
          .filter(Boolean)
      )]
    : [];

  if (!themes.length) {
    console.error(
      '[SeasonFX] No theme specified. Add data-theme or data-themes.'
    );
    return null;
  }

  const effectsAttribute = script.dataset.effects;

  const effects = effectsAttribute
    ? effectsAttribute
        .split(",")
        .map(effect => effect.trim().toLowerCase())
        .filter(Boolean)
    : ["all"];

  const enabled = script.dataset.enabled !== "false";

  return {
    themes,
    effects,
    enabled
  };
}
