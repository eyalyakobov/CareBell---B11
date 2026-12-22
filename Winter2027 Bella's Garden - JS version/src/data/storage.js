// Saves the user's garden in localStorage, so a page refresh keeps the tree.
const KEY = 'bellasGarden';

export function loadSavedState() {
  const text = localStorage.getItem(KEY);
  if (text === null) {
    return null;
  }
  let saved;
  try {
    saved = JSON.parse(text);
  } catch (error) {
    return null; // the saved text is broken, start a new garden
  }

  // "Today's activities" start again every new day
  const today = new Date().toDateString();
  if (saved.day !== today) {
    saved.recordedToday = [];
  }
  return saved;
}

export function saveState(state) {
  const toSave = {
    treeType: state.treeType,
    growth: state.growth,
    recordedToday: state.recordedToday,
    friendsGrowth: state.friendsGrowth,
    day: new Date().toDateString(),
  };
  localStorage.setItem(KEY, JSON.stringify(toSave));
}
