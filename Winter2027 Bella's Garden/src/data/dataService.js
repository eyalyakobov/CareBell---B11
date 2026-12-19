// Loads the fake data from a JSON file with fetch, like a real server would send it.
// Later, only the address here changes to the real server.
export let appData = null;

export async function loadData() {
  const response = await fetch('/data/fakeData.json');
  appData = await response.json();
}
