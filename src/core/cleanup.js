
let activeCleanup = null;

export function registerCleanup(cleanupFunction) {
  activeCleanup = cleanupFunction;
}

export function destroy() {
  if (!activeCleanup) return;

  const cleanup = activeCleanup;
  activeCleanup = null;

  cleanup();
}

export function isActive() {
  return activeCleanup !== null;
}
