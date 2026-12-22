
import css from "./style.css?inline";
import sleighImage from "./assets/christmas-sleigh.png";
import { prefersReducedMotion } from "../../core/utils";

// All available Christmas effects.
export const all = [
  "snow",
  "corners",
  "lights",
  "particles",
  "sleigh",
  "trees",
  "snowman",
  "presents"
];

export const supportedEffects = all;

// Christmas is active from December 1 to January 3.
export const season = {
  start: { month: 12, day: 1 },
  end: { month: 1, day: 3 }
};

// ==========================================
// 1. SNOWFALL AND ACCUMULATING SNOW
// ==========================================

function mountSnow(root) {
  const snowContainer = document.createElement("div");
  snowContainer.className = "sfx-snow-container";

  root.appendChild(snowContainer);

  if (prefersReducedMotion()) return;

  for (let i = 0; i < 34; i++) {
    const flake = document.createElement("span");
    const depth = Math.random();

    flake.className = "sfx-snowflake";
    flake.textContent = "❄";

    flake.style.left = `${Math.random() < 0.5 ? Math.random() * 16 : 84 + Math.random() * 16}%`;
    flake.style.fontSize = `${7 + depth * 13}px`;
    flake.style.opacity = `${0.2 + depth * 0.55}`;
    flake.style.animationDuration = `${8 + Math.random() * 13}s`;
    flake.style.animationDelay = `${Math.random() * -20}s`;

    flake.style.setProperty(
      "--sfx-drift",
      `${-35 + Math.random() * 70}px`
    );

    snowContainer.appendChild(flake);
  }

  for (let i = 0; i < 0; i++) {
    const puff = document.createElement("span");

    puff.className = "sfx-snow-puff";
    puff.style.left = `${8 + Math.random() * 84}%`;

    puff.style.setProperty(
      "--sfx-puff-delay",
      `${Math.random() * 0.7}s`
    );

    snowbank.appendChild(puff);
  }
}

// ==========================================
// 2. EVERGREEN CORNERS
// ==========================================

function mountCorners(root) {
  const corners = document.createElement("div");
  corners.className = "sfx-corners";

  const positions = [
    "top-left",
    "top-right",
    "bottom-left",
    "bottom-right"
  ];

  const artwork = `
    <svg viewBox="0 0 180 130" aria-hidden="true">
      <path
        d="M 7 5 C 47 10, 60 35, 91 59 S 139 96, 173 116"
        fill="none"
        stroke="#315b3d"
        stroke-width="7"
        stroke-linecap="round"
      />

      <g fill="none" stroke="#315b3d" stroke-width="3"
         stroke-linecap="round">
        <path d="M 28 12 L 15 0 M 28 12 L 39 1 M 28 12 L 13 18"/>
        <path d="M 49 23 L 35 8 M 49 23 L 62 10 M 49 23 L 34 31"/>
        <path d="M 70 41 L 58 23 M 70 41 L 86 29 M 70 41 L 55 51"/>
        <path d="M 94 61 L 84 43 M 94 61 L 111 49 M 94 61 L 80 73"/>
        <path d="M 119 81 L 109 64 M 119 81 L 136 72 M 119 81 L 105 93"/>
        <path d="M 145 100 L 137 83 M 145 100 L 162 91 M 145 100 L 133 112"/>
      </g>

      <g>
        <path d="M 61 28 L 61 42" stroke="#b89a55" stroke-width="1.5"/>
        <circle cx="61" cy="48" r="7" fill="#a83e36"/>
        <circle cx="59" cy="46" r="2" fill="#e9b6a2"/>

        <path d="M 112 69 L 112 82" stroke="#b89a55" stroke-width="1.5"/>
        <circle cx="112" cy="88" r="6" fill="#c2a35e"/>
        <circle cx="110" cy="86" r="1.8" fill="#fff0c9"/>

        <path d="M 145 94 L 145 104" stroke="#b89a55" stroke-width="1.5"/>
        <circle cx="145" cy="110" r="5" fill="#a83e36"/>
      </g>
    </svg>
  `;

  positions.forEach(position => {
    const corner = document.createElement("div");

    corner.className = `sfx-corner sfx-corner--${position}`;
    corner.innerHTML = artwork;

    corners.appendChild(corner);
  });

  root.appendChild(corners);
}

// ==========================================
// 3. CHRISTMAS LIGHTS
// ==========================================

function mountLights(root) {
  const lights = document.createElement("div");
  lights.className = "sfx-lights";

  const cable = document.createElement("div");
  cable.className = "sfx-light-cable";

  lights.appendChild(cable);

  const bulbCount = 17;
  const bulbColours = ["gold", "red", "green", "ivory"];

  for (let i = 0; i < bulbCount; i++) {
    const position = i / (bulbCount - 1);
    const curve = 12 + Math.sin(position * Math.PI) * 32;

    const socket = document.createElement("span");
    socket.className = "sfx-light-socket";
    socket.style.left = `${position * 100}%`;
    socket.style.top = `${curve}%`;

    const bulb = document.createElement("span");
    bulb.className = "sfx-light-bulb";

    bulb.classList.add(
      `sfx-light-bulb--${bulbColours[i % bulbColours.length]}`
    );

    bulb.style.animationDelay = `${(i % 5) * -0.7}s`;

    socket.appendChild(bulb);
    lights.appendChild(socket);
  }

  root.appendChild(lights);
}

// ==========================================
// 4. FLOATING GOLD PARTICLES
// ==========================================

function mountParticles(root) {
  if (prefersReducedMotion()) return;

  const layer = document.createElement("div");
  layer.className = "sfx-particles";

  for (let i = 0; i < 24; i++) {
    const particle = document.createElement("span");
    const size = 2 + Math.random() * 3;

    particle.className = "sfx-particle";
    particle.style.left = `${Math.random() < 0.5 ? Math.random() * 12 : 88 + Math.random() * 12}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.animationDuration = `${5 + Math.random() * 9}s`;
    particle.style.animationDelay = `${Math.random() * -12}s`;

    layer.appendChild(particle);
  }

  root.appendChild(layer);
}

// ==========================================
// 5. SANTA AND REINDEER
// ==========================================

function mountSleigh(root) {
  if (prefersReducedMotion()) return;

  const sleigh = document.createElement("div");
  sleigh.className = "sfx-sleigh";

  const image = document.createElement("img");

  image.src = sleighImage;
  image.alt = "";
  image.draggable = false;

  sleigh.appendChild(image);
  root.appendChild(sleigh);

  sleigh.addEventListener(
    "animationend",
    () => sleigh.remove(),
    { once: true }
  );
}


function mountTrees(root) {
  const layer = document.createElement("div");
  layer.className = "sfx-tree-layer";
  layer.innerHTML = `<svg class="sfx-tree sfx-tree--left" viewBox="0 0 220 340" aria-hidden="true"><path d="M110 10 55 102h30L35 168h42L18 239h184l-59-71h42l-50-66h30z" fill="#246b43" stroke="#17452f" stroke-width="4"/><path d="M96 237h28v83H96z" fill="#805333"/><path d="m110 8 6 18 18 1-14 11 5 18-15-10-15 10 5-18-14-11 18-1z" fill="#ffd36b"/><g stroke="#e7d18a" stroke-width="3" fill="none"><path d="M72 111q38 28 76 0M54 177q56 34 112 0M37 229q73 38 146 0"/></g><g><circle cx="76" cy="126" r="7" fill="#f3c45e"/><circle cx="144" cy="144" r="7" fill="#d94f48"/><circle cx="93" cy="187" r="8" fill="#e8f0d1"/><circle cx="151" cy="207" r="7" fill="#e0a33e"/></g></svg><svg class="sfx-tree sfx-tree--right" viewBox="0 0 220 340" aria-hidden="true"><path d="M110 10 55 102h30L35 168h42L18 239h184l-59-71h42l-50-66h30z" fill="#1d6240" stroke="#123d2c" stroke-width="4"/><path d="M96 237h28v83H96z" fill="#805333"/><path d="m110 8 6 18 18 1-14 11 5 18-15-10-15 10 5-18-14-11 18-1z" fill="#ffe09a"/><g stroke="#d6e6b7" stroke-width="4" fill="none"><path d="M68 111q42 30 84 0M49 177q61 35 122 0M32 229q78 39 156 0"/></g></svg>`;
  root.appendChild(layer);
}

function mountSnowman(root) {
  const el = document.createElement("div");
  el.className = "sfx-snowman";
  el.innerHTML = `<svg viewBox="0 0 190 250" aria-hidden="true"><ellipse cx="94" cy="228" rx="73" ry="12" fill="#b8d4e5" opacity=".45"/><circle cx="94" cy="169" r="65" fill="#f8fcff" stroke="#d5e8f3" stroke-width="4"/><circle cx="94" cy="83" r="48" fill="#fff" stroke="#d5e8f3" stroke-width="4"/><path d="M55 44 69 12h53l13 32z" fill="#b52e35" stroke="#7c2029" stroke-width="4"/><path d="M50 42h91v14H50z" fill="#f4f0e7"/><path d="m94 87 45 12-45 9z" fill="#e88735"/><circle cx="78" cy="76" r="5" fill="#253d49"/><circle cx="111" cy="76" r="5" fill="#253d49"/><path d="M82 95q12 12 24 0" fill="none" stroke="#8b4a3c" stroke-width="3"/><path d="M43 139q51 22 102 0" fill="none" stroke="#b52e35" stroke-width="17"/><path d="M123 145 143 172l-18-4" fill="#b52e35"/><circle cx="94" cy="163" r="5" fill="#344b58"/><circle cx="94" cy="190" r="5" fill="#344b58"/><path d="M34 151 8 132M154 151l27-19" stroke="#805333" stroke-width="7" stroke-linecap="round"/></svg>`;
  root.appendChild(el);
}

function mountPresents(root) {
  const layer = document.createElement("div");
  layer.className = "sfx-present-layer";
  layer.innerHTML = `<svg class="sfx-present sfx-present--one" viewBox="0 0 130 112" aria-hidden="true"><rect x="8" y="39" width="114" height="68" rx="5" fill="#b92f3d"/><path d="M57 39h17v68H57zM8 62h114v13H8z" fill="#f4d27b"/><path d="M65 39C18 35 28 3 51 10c12 4 14 17 14 29 0-12 8-29 23-27 25 3 12 30-23 27z" fill="#f4d27b"/></svg><svg class="sfx-present sfx-present--two" viewBox="0 0 120 100" aria-hidden="true"><rect x="6" y="34" width="108" height="62" rx="5" fill="#286b48"/><path d="M52 34h16v62H52zM6 55h108v12H6z" fill="#f2e8d5"/><path d="M60 34C20 30 25 5 45 8c11 2 15 14 15 26 2-12 10-25 24-23 21 4 7 26-24 23z" fill="#f2e8d5"/></svg><svg class="sfx-present sfx-present--three" viewBox="0 0 100 86" aria-hidden="true"><rect x="5" y="29" width="90" height="54" rx="5" fill="#d99b35"/><path d="M43 29h14v54H43zM5 48h90v11H5z" fill="#b52f3b"/></svg>`;
  root.appendChild(layer);
}

// ==========================================
// THEME MOUNT

// ==========================================

export function mount({ root, effects = all }) {
  const style = document.createElement("style");
  style.textContent = css;

  root.appendChild(style);

  if (effects.includes("snow")) {
    mountSnow(root);
  }

  if (effects.includes("corners")) {
    mountCorners(root);
  }

  if (effects.includes("lights")) {
    mountLights(root);
  }

  if (effects.includes("particles")) {
    mountParticles(root);
  }

  if (effects.includes("sleigh")) {
    mountSleigh(root);
  }
  if (effects.includes("trees")) mountTrees(root);
  if (effects.includes("snowman")) mountSnowman(root);
  if (effects.includes("presents")) mountPresents(root);
}
