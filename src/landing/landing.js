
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
const generatedCode = document.getElementById("generatedCode");

const selectedThemeNames = document.getElementById("selectedThemeNames");
const selectionCount = document.getElementById("selectionCount");
const stickySelection = document.getElementById("stickySelection");

const viewAllButton = document.getElementById("viewAllButton");
const generateButton = document.getElementById("generateButton");
const copyButton = document.getElementById("copyButton");

const selectedThemes = new Set();

let showAllThemes = false;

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

  generateCode();
}

function generateCode() {
  if (!selectedThemes.size) {
    generatedCode.textContent =
      "Select one or more themes to generate your script.";
    return;
  }

  const version = versionInput.value.trim();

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

  // Select or deselect every available theme.
  document.getElementById("allThemesButton")
    .addEventListener("click", toggleAllThemes);

  // Handle individual theme selections.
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

  // Only show View All when more than five actual themes exist.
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

versionInput.addEventListener("input", generateCode);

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
