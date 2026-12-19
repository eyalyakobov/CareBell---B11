import './style.css';
import { groupGarden, activities, helpFriendWater } from './data/fakeData.js';
import { homeScreen } from './screens/home.js';
import { chooseTreeScreen } from './screens/chooseTree.js';
import { myGardenScreen } from './screens/myGarden.js';
import { activitiesScreen } from './screens/activities.js';
import { groupGardenScreen } from './screens/groupGarden.js';
import { newGardenScreen } from './screens/newGarden.js';

// All the app's data lives in one state object. After every change we call render().
const state = {
  treeType: null,          // null = no tree chosen yet
  growth: 0,               // new trees start as a sprout
  recordedToday: [],
  friendsGrowth: Object.fromEntries(groupGarden.members.filter(m => !m.isMe).map(m => [m.id, m.growth])),
  groupMessage: '',
  createdGarden: '',
};

// Router: each hash (#home, #garden, ...) maps to a screen function
const screens = {
  home: homeScreen,
  choose: chooseTreeScreen,
  garden: myGardenScreen,
  activities: activitiesScreen,
  group: groupGardenScreen,
  new: newGardenScreen,
};

function navigate(name) {
  // The first visit to "My garden" goes to choosing a tree
  if (name === 'garden' && !state.treeType) name = 'choose';
  location.hash = name;
}

function render() {
  const name = location.hash.slice(1) || 'home';
  const screen = screens[name] || homeScreen;
  if (name === 'garden' && !state.treeType) return navigate('garden');
  document.querySelector('#app').innerHTML = screen(state);
}

// One click handler for the whole app (event delegation)
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-nav], [data-choose], [data-activity], [data-water]');
  if (!el) return;

  if (el.dataset.nav) {
    state.groupMessage = '';
    if (el.dataset.nav === 'new') state.createdGarden = '';
    navigate(el.dataset.nav);
  } else if (el.dataset.choose) {
    state.treeType = el.dataset.choose;
    navigate('garden');
  } else if (el.dataset.activity) {
    // CareBell records the activity automatically and the tree gets water
    const activity = activities.find(a => a.id === el.dataset.activity);
    state.recordedToday.push({ name: activity.name, water: activity.water });
    state.growth += activity.water;
    render();
  } else if (el.dataset.water) {
    const member = groupGarden.members.find(m => m.id === Number(el.dataset.water));
    state.friendsGrowth[member.id] += helpFriendWater;
    state.growth += helpFriendWater; // helping others also waters my own tree
    state.groupMessage = `You watered ${member.name}'s tree. Bella will tell them.`;
    render();
  }
});

document.addEventListener('submit', (e) => {
  if (e.target.id !== 'new-garden-form') return;
  e.preventDefault();
  state.createdGarden = new FormData(e.target).get('gardenName');
  render();
});

window.addEventListener('hashchange', render);
render();
