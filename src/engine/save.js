// Save data in localStorage. The state object must be plain JSON.
const KEY = 'solara.save.v1';

export function saveGame(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ version: 1, savedAt: Date.now(), state }));
  } catch {
    /* storage can be blocked; play continues without saving */
  }
}

export function loadGame() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || data.version !== 1 || !data.state) return null;
    return data.state;
  } catch {
    return null;
  }
}

export function hasSave() {
  return !!loadGame();
}

export function clearSave() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
