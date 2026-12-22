import './style.css';
import { appData, loadData } from './data/dataService.js';
import { loadSavedState, saveState } from './data/storage.js';
import { homeScreen } from './screens/home.js';
import { chooseTreeScreen } from './screens/garden/chooseTree.js';
import { myGardenScreen } from './screens/garden/myGarden.js';
import { activitiesScreen } from './screens/garden/activities.js';
import { groupGardenScreen } from './screens/group/groupGarden.js';
import { newGardenScreen } from './screens/group/newGarden.js';

// All the app's data is kept in one object
const state = {
  treeType: null,     // null = no tree chosen yet
  growth: 0,          // a new tree starts as a sprout
  recordedToday: [],
  friendsGrowth: {},
  groupMessage: '',
  createdGarden: '',
};

// Draws the screen that matches the address (#home, #garden ...)
function render() {
  let name = location.hash.replace('#', '');
  if (name === '') {
    name = 'home';
  }

  // The first visit to "My garden" goes to choosing a tree
  if (name === 'garden' && state.treeType === null) {
    location.hash = 'choose';
    return;
  }

  let html = '';
  if (name === 'choose') {
    html = chooseTreeScreen();
  } else if (name === 'garden') {
    html = myGardenScreen(state);
  } else if (name === 'activities') {
    html = activitiesScreen(state);
  } else if (name === 'group') {
    html = groupGardenScreen(state);
  } else if (name === 'new') {
    html = newGardenScreen(state);
  } else {
    html = homeScreen();
  }

  document.getElementById('app').innerHTML = html;
  saveState(state);
}

// ---- Functions the buttons call (onclick) ----

function goTo(screenName) {
  state.groupMessage = '';
  if (screenName === 'new') {
    state.createdGarden = '';
  }
  location.hash = screenName;
}

function chooseTree(type) {
  state.treeType = type;
  location.hash = 'garden';
}

// CareBell records the activity automatically and the tree gets water
function doActivity(id) {
  for (let i = 0; i < appData.activities.length; i++) {
    const activity = appData.activities[i];
    if (activity.id === id) {
      state.recordedToday.push({ name: activity.name, water: activity.water });
      state.growth += activity.water;
    }
  }
  render();
}

// Watering a friend's tree also waters my own tree
function waterFriend(memberId) {
  const members = appData.groupGarden.members;
  for (let i = 0; i < members.length; i++) {
    if (members[i].id === memberId) {
      state.friendsGrowth[memberId] += appData.helpFriendWater;
      state.growth += appData.helpFriendWater;
      state.groupMessage = 'You watered ' + members[i].name + "'s tree. Bella will tell them.";
      appData.groupGarden.recentActivity.unshift('You watered ' + members[i].name + "'s tree");
    }
  }
  render();
}

function createGarden() {
  const gardenName = document.getElementById('gardenName').value.trim();
  if (gardenName === '') {
    alert('Please write a name for the garden');
    return;
  }
  state.createdGarden = gardenName;
  render();
}

// The buttons use onclick="...", so the functions must be on window
window.goTo = goTo;
window.chooseTree = chooseTree;
window.doActivity = doActivity;
window.waterFriend = waterFriend;
window.createGarden = createGarden;

// ---- Start: load the data, then the saved garden, then draw ----

async function start() {
  await loadData();

  // Every friend starts with the growth from the data file
  const members = appData.groupGarden.members;
  for (let i = 0; i < members.length; i++) {
    if (!members[i].isMe) {
      state.friendsGrowth[members[i].id] = members[i].growth;
    }
  }

  // If there is a saved garden, continue from it
  const saved = loadSavedState();
  if (saved !== null) {
    state.treeType = saved.treeType;
    state.growth = saved.growth;
    state.recordedToday = saved.recordedToday;
    state.friendsGrowth = saved.friendsGrowth;
  }

  render();
}

window.addEventListener('hashchange', render);
start();
