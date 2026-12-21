# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.


## Contributing to SeasonFX

SeasonFX is an open-source project, and contributions are welcome. You can contribute by creating new seasonal themes, improving existing effects, fixing bugs, or improving documentation.

This guide explains how to create a theme and submit it for inclusion in the official SeasonFX library.

### 1. Before You Start

You will need:

- [Node.js](https://nodejs.org/) and npm installed.
- [Git](https://git-scm.com/) installed.
- A GitHub account.
- Basic knowledge of JavaScript, CSS, and Git.

Clone your fork of the repository to your computer.

```cmd
git clone https://github.com/YOUR_USERNAME/seasonfx.git
cd seasonfx
```

Add the official SeasonFX repository as the upstream remote:

```cmd
git remote add upstream https://github.com/Issac-dev/seasonfx.git
```

Install the project dependencies:

```cmd
npm install
```

### 2. Create a New Theme

All themes live inside:

```text
src/themes/
```

Create a new folder using your theme name. Use lowercase names and hyphens where necessary.

Example:

```text
src/
└── themes/
    ├── christmas/
    │   ├── assets/
    │   ├── index.js
    │   └── style.css
    │
    └── halloween/
        ├── assets/
        ├── index.js
        └── style.css
```

Each theme should contain:

| File or folder | Purpose |
|---|---|
| `assets/` | Images and other theme assets |
| `index.js` | Theme configuration and effect logic |
| `style.css` | Styles used by the theme |

Use the existing Christmas theme as your reference implementation. Follow its export structure and mounting conventions.

### 3. Implement Your Theme

Your theme must follow the SeasonFX core theme contract.

At minimum, provide:

- `all`: an array containing the available effect names.
- `supportedEffects`: the supported effects array, where required by the current core.
- `season`: the theme's activation date range.
- `mount()`: the function that creates and mounts the theme's effects.

Example date configuration:

```js
export const all = [
  "effect-one",
  "effect-two"
];

export const supportedEffects = all;

export const season = {
  start: { month: 10, day: 1 },
  end: { month: 10, day: 31 }
};
```

The example dates represent October 1 to October 31.

Your theme's `mount()` implementation should follow the existing Christmas theme's mounting conventions.

### 4. Theme Development Guidelines

All contributions must follow these guidelines:

1. Keep effects lightweight and avoid unnecessary resource consumption.
2. Respect the user's `prefers-reduced-motion` setting.
3. Keep styles isolated so they do not interfere with the host website.
4. Do not modify the host website's layout or existing content.
5. Keep decoration layers non-interactive where appropriate.
6. Avoid unnecessary external dependencies.
7. Do not introduce automatic audio or unexpected sound.
8. Ensure the theme can be safely removed through the SeasonFX cleanup mechanism.
9. Use original or appropriately licensed assets.
10. Ensure effects work across common screen sizes.

### 5. Register Your Theme in the Core

Creating a theme folder alone does not add it to the published SeasonFX plugin.

The core maintains an explicit theme registry.

Open:

```text
src/core/mount.js
```

Import your theme:

```js
import * as christmas from "../themes/christmas";
import * as halloween from "../themes/halloween";
```

Add it to the registry:

```js
const themes = {
  christmas,
  halloween
};
```

Do not remove or overwrite existing theme registrations.

### 6. Test Your Theme

Start the Studio locally:

```cmd
npm run dev
```

Check that your theme appears in the theme selector.

Build the Studio:

```cmd
npm run build
```

Build the distributable plugin:

```cmd
npm run build:plugin
```

Confirm that the build completes without errors.

Test your theme in a browser and check:

- The theme mounts correctly.
- Its effects display as expected.
- Its active dates are respected.
- Reduced-motion preferences are respected.
- Other themes continue to work.
- `SeasonFX.destroy()` removes the decorations.

### 7. Create a Branch and Submit Your Contribution

Before creating your branch, synchronise your local main branch with the official repository:

```cmd
git checkout main
git fetch upstream
git pull upstream main
```

Create a new branch:

```cmd
git checkout -b feature/add-halloween-theme
```

Add your changes:

```cmd
git add .
```

Commit your work:

```cmd
git commit -m "Add Halloween theme"
```

Push your branch to your fork:

```cmd
git push origin feature/add-halloween-theme
```

Open GitHub and create a Pull Request from your branch into:

```text
Issac-dev/seasonfx → main
```

Include the following in your Pull Request:

- Theme name and description.
- Effects included.
- Active date range.
- Screenshots or a short demonstration.
- Confirmation that the plugin and Studio builds pass.

Do not publish directly to npm. Official npm releases are managed by the project maintainer.

---

## Maintainer Guide: Reviewing and Publishing Contributions

The following steps are for the SeasonFX repository maintainer.

### 1. Review and Merge a Pull Request

Review the submitted code on GitHub.

Check the theme implementation, assets, date configuration, core registration, and build results.

When the contribution is approved, merge the Pull Request into `main`.

### 2. Update Your Local Repository

Open your SeasonFX project in VS Code.

Run:

```cmd
git checkout main
git pull origin main
npm install
```

This downloads the approved contribution and synchronises your local repository.

### 3. Test the Updated Project

Run:

```cmd
npm run build
npm run build:plugin
```

Confirm that both builds complete successfully.

Test the newly added theme in the Studio and inspect the generated plugin.

### 4. Update the Package Version

Use semantic versioning:

- **PATCH**: Bug fixes and small corrections.
- **MINOR**: New themes and backwards-compatible features.
- **MAJOR**: Breaking changes.

For a new theme, use a minor version update.

Example:

```cmd
npm version minor
```

This automatically updates the package version, updates the lockfile, creates a Git commit, and creates a version tag.

For example:

```text
1.0.0 → 1.1.0
```

### 5. Publish the Updated Package

Run:

```cmd
npm publish
```

The `prepublishOnly` script automatically builds the plugin before publication.

Verify the published version:

```cmd
npm view seasonfx version
```

### 6. Push the Release to GitHub

After a successful npm publication, push the release commit and tag:

```cmd
git push origin main --follow-tags
```

This keeps the GitHub repository and npm release history synchronised.

### 7. Deploy the Updated Studio

Deploy the updated Studio through Vercel.

If Vercel is connected to the GitHub repository with automatic deployments enabled, pushing to `main` should trigger a new deployment.

Check the deployed Studio and confirm that the new theme appears in the selector.

---

## Important: How Theme Updates Reach Users

Adding a theme to GitHub does not automatically update the npm package.

SeasonFX has two separate distribution processes:

| Component | How it updates |
|---|---|
| Theme selector in Studio | Updated when the Studio is rebuilt and deployed |
| Published plugin on npm | Updated when the maintainer publishes a new npm version |
| jsDelivr CDN | Serves the published npm version |
| Existing installations | Continue using their pinned package version |

For example, if Halloween is added in version `1.1.0`, users can install it with:

```html
<script
  src="https://cdn.jsdelivr.net/npm/seasonfx@1.1.0/plugin-dist/seasonfx.min.js"
  data-theme="halloween"
  data-effects="all"
  defer
></script>
```

Users who are still using version `1.0.0` will not automatically receive the new theme.

**The SeasonFX maintainer controls official releases.** Contributions must be reviewed, merged, built, and published before they become available through npm and the CDN.

Thank you for helping build SeasonFX and make seasonal experiences more accessible across the web.