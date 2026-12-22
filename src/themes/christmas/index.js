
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
}
