
const themeModules = import.meta.glob("../themes/*/index.js");

const themeNames = Object.keys(themeModules)
  .map(path => {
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

function updateSelection() {
  const names = [...selectedThemes];

  selectionCount.textContent =
    `${names.length} theme${names.length === 1 ? "" : "s"} selected`;

  stickySelection.textContent = names.length
    ? names.map(name => name.replace(/[-_]/g, " ")).join(", ")
    : "Select your themes above.";

  selectedThemeNames.textContent = names.length
    ? names.map(name => name.replace(/[-_]/g, " ")).join(", ")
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
  src="https://cdn.jsdelivr.net/npm/seasonfx@${version}/dist/seasonfx.min.js"
  data-themes="${themes}"
  data-effects="all"
  defer
><\/script>`;

  generatedCode.textContent = code;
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
    : themeNames.slice(0, 6);

  themeGrid.innerHTML = visibleThemes.map((theme, index) => {
    const selected = selectedThemes.has(theme);

    return `
      <label class="theme-card ${selected ? "selected" : ""}"
             data-theme="${theme}">
        <input
          type="checkbox"
          value="${theme}"
          ${selected ? "checked" : ""}
        >

        <span class="theme-number">
          THEME / ${String(index + 1).padStart(2, "0")}
        </span>

        <strong>${theme.replace(/[-_]/g, " ")}</strong>

        <small>${selected ? "SELECTED ✓" : "ADD THEME +"}</small>
      </label>
    `;
  }).join("");

  themeGrid.querySelectorAll(".theme-card").forEach(card => {
    card.addEventListener("click", event => {
      event.preventDefault();

      const theme = card.dataset.theme;

      if (selectedThemes.has(theme)) {
        selectedThemes.delete(theme);
      } else {
        selectedThemes.add(theme);
      }

      renderThemes();
      updateSelection();
    });
  });

  viewAllButton.hidden = themeNames.length <= 6;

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
