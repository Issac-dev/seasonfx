import packageJson from "../../package.json";

const themeModules = import.meta.glob("../themes/*/index.js");

const themeNames = Object.keys(themeModules)
  .map((path) => {
    const match = path.match(/\/themes\/([^/]+)\/index\.js$/);
    return match ? match[1] : null;
  })
  .filter(Boolean)
  .sort();

const themeGrid = document.getElementById("themeGrid");
const versionInput = document.getElementById("packageVersion");
versionInput.value = packageJson.version;
const generatedCode = document.getElementById("generatedCode");

const selectedThemeNames = document.getElementById("selectedThemeNames");
const selectionCount = document.getElementById("selectionCount");
const stickySelection = document.getElementById("stickySelection");
const previewStatus = document.getElementById("previewStatus");

const viewAllButton = document.getElementById("viewAllButton");
const generateButton = document.getElementById("generateButton");
const previewButton = document.getElementById("previewButton");
const copyButton = document.getElementById("copyButton");

const selectedThemes = new Set();

let showAllThemes = false;
let previewActive = false;
let previewRoot = null;
let previewRenderId = 0;

const INITIAL_THEME_COUNT = 5;

function formatThemeName(name) {
  return name.replace(/[-_]/g, " ");
}

function areAllThemesSelected() {
  return (
    themeNames.length > 0 &&
    themeNames.every((theme) => selectedThemes.has(theme))
  );
}

function removePreview() {
  previewRenderId += 1;

  if (previewRoot) {
    previewRoot.remove();
    previewRoot = null;
  }

  previewActive = false;
  previewButton.disabled = selectedThemes.size === 0;
  previewButton.textContent = "Preview";
  previewButton.setAttribute("aria-pressed", "false");
  previewStatus.textContent = "Preview is off";
}

async function renderPreview() {
  if (!previewActive || !selectedThemes.size) {
    if (previewActive && !selectedThemes.size) removePreview();
    return;
  }

  const renderId = ++previewRenderId;

  if (!previewRoot) {
    previewRoot = document.createElement("div");
    previewRoot.id = "seasonfx-studio-preview";
    previewRoot.setAttribute("aria-hidden", "true");
    Object.assign(previewRoot.style, {
      position: "fixed",
      inset: "0",
      width: "100%",
      height: "100%",
      overflow: "hidden",
      pointerEvents: "none",
      zIndex: "20",
      isolation: "isolate",
      background: "transparent"
    });
    document.body.appendChild(previewRoot);
  } else {
    previewRoot.replaceChildren();
  }

  previewStatus.textContent = "Loading selected themes…";

  const selected = [...selectedThemes];

  const loadedThemes = await Promise.all(
    selected.map(async (name) => {
      const path = `../themes/${name}/index.js`;
      const loadTheme = themeModules[path];

      if (!loadTheme) {
        console.warn(`[SeasonFX Studio] Theme module not found: ${name}`);
        return null;
      }

      try {
        return { name, module: await loadTheme() };
      } catch (error) {
        console.error(`[SeasonFX Studio] Could not load ${name} preview:`, error);
        return null;
      }
    })
  );

  // Ignore an older async render if the selection changed while modules loaded.
  if (!previewActive || renderId !== previewRenderId || !previewRoot) return;

  let mountedCount = 0;

  for (const item of loadedThemes) {
    if (!item || typeof item.module.mount !== "function") continue;

    const themeRoot = document.createElement("div");
    themeRoot.className = `sfx-${item.name}`;
    themeRoot.dataset.seasonfxPreview = item.name;
    themeRoot.setAttribute("aria-hidden", "true");

    Object.assign(themeRoot.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      overflow: "hidden",
      pointerEvents: "none",
      isolation: "isolate",
      background: "transparent"
    });

    previewRoot.appendChild(themeRoot);

    try {
      const effects = item.module.supportedEffects || item.module.all || [];
      item.module.mount({ root: themeRoot, effects: [...effects] });
      mountedCount += 1;
    } catch (error) {
      themeRoot.remove();
      console.error(`[SeasonFX Studio] Could not mount ${item.name} preview:`, error);
    }
  }

  previewStatus.textContent = mountedCount
    ? `Live preview · ${mountedCount} theme${mountedCount === 1 ? "" : "s"}`
    : "No selected themes could be previewed";
}

function updateSelection() {
  const names = [...selectedThemes];

  selectionCount.textContent =
    `${names.length} theme${names.length === 1 ? "" : "s"} selected`;

  stickySelection.textContent = names.length
    ? names.map(formatThemeName).join(", ")
    : "Select your themes above.";

  selectedThemeNames.textContent = names.length
    ? names.map(formatThemeName).join(", ")
    : "None";

  previewButton.disabled = names.length === 0;

  if (previewActive) {
    if (names.length) {
      renderPreview();
    } else {
      removePreview();
    }
  }

  generateCode();
}

function generateCode() {
  if (!selectedThemes.size) {
    generatedCode.textContent =
      "Select one or more themes to generate your script.";
    return;
  }

  const version = packageJson.version;

  if (!/^\d+\.\d+\.\d+(?:-[\w.-]+)?$/.test(version)) {
    generatedCode.textContent =
      "Enter a valid version, e.g. 1.0.0";
    return;
  }

  const themes = [...selectedThemes].join(",");

  const code = `<script
  src="https://cdn.jsdelivr.net/npm/seasonfx@${version}/plugin-dist/seasonfx.min.js"
  data-themes="${themes}"
  data-effects="all"
  defer
></script>`;

  generatedCode.textContent = code;
}

function toggleAllThemes() {
  if (areAllThemesSelected()) {
    selectedThemes.clear();
  } else {
    selectedThemes.clear();

    themeNames.forEach((theme) => {
      selectedThemes.add(theme);
    });
  }

  renderThemes();
  updateSelection();
}

function renderThemes() {
  if (!themeNames.length) {
    themeGrid.innerHTML = `
      <div class="empty-state">
        No themes found. Add a theme folder containing index.js.
      </div>
    `;

    viewAllButton.hidden = true;
    return;
  }

  const visibleThemes = showAllThemes
    ? themeNames
    : themeNames.slice(0, INITIAL_THEME_COUNT);

  const allSelected = areAllThemesSelected();

  const allThemesCard = `
    <button
      type="button"
      class="theme-card all-themes-card ${allSelected ? "selected" : ""}"
      id="allThemesButton"
      aria-pressed="${allSelected}"
    >
      <span class="theme-number">THEME / ALL</span>
      <strong>All Themes</strong>
      <small>${allSelected ? "DESELECT ALL ↺" : "SELECT ALL +"}</small>
    </button>
  `;

  const individualThemeCards = visibleThemes.map((theme, index) => {
    const selected = selectedThemes.has(theme);

    return `
      <label class="theme-card ${selected ? "selected" : ""}"
             data-theme="${theme}">
        <input
          type="checkbox"
          value="${theme}"
          ${selected ? "checked" : ""}
          aria-label="Select ${formatThemeName(theme)} theme"
        >
        <span class="theme-number">
          THEME / ${String(index + 1).padStart(2, "0")}
        </span>
        <strong>${formatThemeName(theme)}</strong>
        <small>${selected ? "SELECTED ✓" : "ADD THEME +"}</small>
      </label>
    `;
  }).join("");

  // All Themes always appears first.
  themeGrid.innerHTML = allThemesCard + individualThemeCards;

  document.getElementById("allThemesButton")
    .addEventListener("click", toggleAllThemes);

  themeGrid.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const theme = checkbox.value;

      if (checkbox.checked) {
        selectedThemes.add(theme);
      } else {
        selectedThemes.delete(theme);
      }

      renderThemes();
      updateSelection();
    });
  });

  viewAllButton.hidden = themeNames.length <= INITIAL_THEME_COUNT;
  viewAllButton.textContent = showAllThemes
    ? "Show fewer themes ↑"
    : "View all themes ↓";
}

viewAllButton.addEventListener("click", () => {
  showAllThemes = !showAllThemes;
  renderThemes();
});

generateButton.addEventListener("click", () => {
  generateCode();

  document.getElementById("generator").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

previewButton.addEventListener("click", () => {
  if (previewActive) {
    removePreview();
    return;
  }

  if (!selectedThemes.size) return;

  previewActive = true;
  previewButton.disabled = false;
  previewButton.textContent = "Stop preview";
  previewButton.setAttribute("aria-pressed", "true");
  renderPreview();
});


copyButton.addEventListener("click", async () => {
  const code = generatedCode.textContent;

  if (!selectedThemes.size || !code.startsWith("<script")) {
    return;
  }

  try {
    await navigator.clipboard.writeText(code);

    copyButton.textContent = "COPIED ✓";

    setTimeout(() => {
      copyButton.textContent = "COPY SCRIPT";
    }, 1800);
  } catch {
    alert("Copy failed. Please copy the generated script manually.");
  }
});

renderThemes();
updateSelection();
