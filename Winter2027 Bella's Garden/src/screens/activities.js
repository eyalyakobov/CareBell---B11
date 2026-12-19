import { screenLayout, menuButton, dropIcon } from '../components/ui.js';
import { activities } from '../data/fakeData.js';

// Screen 4: Today's activities. Bella suggests activities as big buttons.
// CareBell records them automatically; here pressing a card stands for doing it.
export function activitiesScreen(state) {
  const suggestions = activities.filter(a => ['movement', 'videoCall', 'bella', 'games'].includes(a.id));
  const waterToday = state.recordedToday.reduce((sum, item) => sum + item.water, 0);

  const cards = suggestions.map(a => `
    <button data-activity="${a.id}" class="bg-white border-2 border-[#235a38] rounded-2xl p-6 flex flex-col items-center gap-3 cursor-pointer hover:bg-[#e3f3e3]">
      <span class="text-2xl font-bold text-center">${a.name}</span>
      <span class="bg-[#235a38] text-white text-lg font-bold px-4 py-1 rounded-full">+${a.water} ${dropIcon()}</span>
    </button>`).join('');

  const summary = state.recordedToday.length === 0
    ? 'No activities yet today'
    : `Today: ${state.recordedToday.length} activities, +${waterToday} water`;

  return screenLayout({
    title: "Today's activities",
    subtitle: 'Bella suggests for today',
    content: `
      <div class="w-full grid grid-cols-2 gap-4">${cards}</div>
      <div class="w-full bg-white p-4 text-xl font-bold text-center">${summary}</div>
      <div class="w-full flex justify-start">${menuButton('Back to garden', 'garden')}</div>`,
  });
}
