import { screenLayout, menuButton, dropIcon } from '../../components/ui.js';
import { appData } from '../../data/dataService.js';

// The activities Bella suggests today
const suggestedIds = ['movement', 'videoCall', 'bella', 'games'];

// Screen 4: Today's activities, shown as big buttons.
// CareBell records them automatically; here pressing a card stands for doing it.
export function activitiesScreen(state) {
  let cards = '';
  for (let i = 0; i < appData.activities.length; i++) {
    const activity = appData.activities[i];
    if (suggestedIds.includes(activity.id)) {
      cards += `
        <button onclick="doActivity('${activity.id}')" class="bg-white border-2 border-[#235a38] rounded-2xl p-6 flex flex-col items-center gap-3 cursor-pointer hover:bg-[#e3f3e3]">
          <span class="text-2xl font-bold text-center">${activity.name}</span>
          <span class="bg-[#235a38] text-white text-lg font-bold px-4 py-1 rounded-full">+${activity.water} ${dropIcon(16)}</span>
        </button>`;
    }
  }

  // Count today's water
  let waterToday = 0;
  for (let i = 0; i < state.recordedToday.length; i++) {
    waterToday += state.recordedToday[i].water;
  }

  let summary = 'No activities yet today';
  if (state.recordedToday.length > 0) {
    summary = 'Today: ' + state.recordedToday.length + ' activities, +' + waterToday + ' water';
  }

  const content = `
    <div class="w-full grid grid-cols-2 gap-4">${cards}</div>
    <div class="w-full bg-white p-4 text-xl font-bold text-center">${summary}</div>
    <div class="w-full flex justify-start">${menuButton('Back to garden', 'garden')}</div>`;
  return screenLayout("Today's activities", 'Bella suggests for today', content);
}
