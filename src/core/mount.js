
import * as christmas from "../themes/christmas";
import * as easter from "../themes/easter";
import * as ramadan from "../themes/ramadan";
import * as halloween from "../themes/halloween";
import * as nigeriaIndependence from "../themes/nigeria-independence";
import * as usaIndependence from "../themes/usa-independence";
import * as nigeriaElection from "../themes/nigeria-election";
import * as uefaChampionsLeague from "../themes/uefa-champions-league";

import { createContainer } from "./utils";
import {
  registerCleanup,
  isActive,
  destroy
} from "./cleanup";

const themes = {
  christmas,
  easter,
  ramadan,
  halloween,
  "nigeria-independence": nigeriaIndependence,
  "usa-independence": usaIndependence,
  "nigeria-election": nigeriaElection,
  "uefa-champions-league": uefaChampionsLeague
};

const mountedThemes = new Map();

function getDateNumber(date) {
  return (date.getMonth() + 1) * 100 + date.getDate();
}

function isInSeason(season, date = new Date()) {
  // Themes without a season are always active.
  if (!season || !season.start || !season.end) {
    return true;
  }

  const current = getDateNumber(date);

  const start =
    season.start.month * 100 + season.start.day;

  const end =
    season.end.month * 100 + season.end.day;

  // Normal date range, e.g. March 1 - April 15.
  if (start <= end) {
    return current >= start && current <= end;
  }

  // Year-crossing range, e.g. December 1 - January 3.
  return current >= start || current <= end;
}

function getThemeEffects(theme, requestedEffects) {
  const supported = theme.supportedEffects || theme.all || [];

  if (
    requestedEffects.includes("all") ||
    requestedEffects.length === 0
  ) {
    return supported;
  }

  return requestedEffects.filter(effect =>
    supported.includes(effect)
  );
}

function mountSingleTheme(name, theme, requestedEffects) {
  const root = createContainer(name);

  document.body.appendChild(root);

  try {
    const effects = getThemeEffects(theme, requestedEffects);

    theme.mount({
      root,
      effects
    });

    mountedThemes.set(name, root);

    console.info(`[SeasonFX] ${name} theme activated.`);
  } catch (error) {
    root.remove();

    console.error(
      `[SeasonFX] Failed to mount ${name}:`,
      error
    );
  }
}

function syncThemes(config) {
  const today = new Date();

  const activeNames = config.themes.filter(name => {
    const theme = themes[name];

    if (!theme) {
      console.warn(
        `[SeasonFX] Theme "${name}" is not available.`
      );
      return false;
    }

    return isInSeason(theme.season, today);
  });

  // Remove themes that are no longer active.
  for (const [name, root] of mountedThemes) {
    if (!activeNames.includes(name)) {
      root.remove();
      mountedThemes.delete(name);

      console.info(`[SeasonFX] ${name} theme deactivated.`);
    }
  }

  // Mount newly active themes.
  for (const name of activeNames) {
    if (mountedThemes.has(name)) continue;

    mountSingleTheme(
      name,
      themes[name],
      config.effects
    );
  }
}

export function mountThemes(config) {
  if (!config || !config.enabled) return;

  if (isActive()) {
    destroy();
  }

  mountedThemes.clear();

  let scheduler;

  const scheduleNextUpdate = () => {
    const now = new Date();
    const nextMidnight = new Date(now);

    nextMidnight.setHours(24, 0, 0, 50);

    const delay = Math.max(
      1000,
      nextMidnight.getTime() - now.getTime()
    );

    scheduler = setTimeout(() => {
      syncThemes(config);
      scheduleNextUpdate();
    }, delay);
  };

  try {
    syncThemes(config);
    scheduleNextUpdate();

    registerCleanup(() => {
      clearTimeout(scheduler);

      for (const root of mountedThemes.values()) {
        root.remove();
      }

      mountedThemes.clear();

      console.info("[SeasonFX] All themes removed.");
    });
  } catch (error) {
    clearTimeout(scheduler);

    for (const root of mountedThemes.values()) {
      root.remove();
    }

    mountedThemes.clear();

    console.error("[SeasonFX] Theme initialization failed:", error);
  }
}

// Backward-compatible export for existing imports.
export const mountTheme = mountThemes;


