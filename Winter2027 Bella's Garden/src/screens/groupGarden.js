import { screenLayout, menuButton, progressBar, dropIcon } from '../components/ui.js';
import { tree } from '../components/tree.js';
import { groupGarden } from '../data/fakeData.js';
import { getGrowthStage } from '../data/treeTypes.js';

// Screen 5: Group garden. One tree per member, a shared milestone, and watering a friend.
export function groupGardenScreen(state) {
  const total = state.growth + Object.values(state.friendsGrowth).reduce((s, g) => s + g, 0);

  const trees = groupGarden.members.map(m => {
    const type = m.isMe ? (state.treeType || 'apple') : m.treeType;
    const growth = m.isMe ? state.growth : state.friendsGrowth[m.id];
    const waterButton = m.isMe ? '' : `
      <button data-water="${m.id}" class="bg-white mt-2 px-3 py-1 text-sm font-semibold cursor-pointer">
        <span class="text-[#235a38]">${dropIcon(14)}</span> Water
      </button>`;
    return `
      <div class="flex flex-col items-center">
        ${tree(type, growth, 130)}
        <div class="bg-white px-3 py-1 font-bold mt-2 text-center">
          ${m.isMe ? 'You' : m.name}
          <div class="text-sm font-normal">${getGrowthStage(growth).name}</div>
        </div>
        ${waterButton}
      </div>`;
  }).join('');

  return screenLayout({
    title: groupGarden.title,
    subtitle: `Garden manager: ${groupGarden.manager} · Garden members: ${groupGarden.members.length}`,
    content: `
      ${progressBar(`Next milestone: ${groupGarden.milestone.name}`, Math.min(total, groupGarden.milestone.goal), groupGarden.milestone.goal)}
      <div class="w-full bg-[#1e4a2c] flex justify-around flex-wrap gap-4 py-6">${trees}</div>
      ${state.groupMessage ? `<p class="w-full bg-white p-3 text-lg font-bold text-center">${state.groupMessage}</p>` : ''}
      <div class="w-full bg-white p-4">
        <p class="text-xl font-bold mb-2">Recent activity</p>
        <ul class="flex flex-col gap-1">${groupGarden.recentActivity.map(i => `<li>${i}</li>`).join('')}</ul>
      </div>
      <div class="w-full flex justify-start">${menuButton('Back', 'home')}</div>`,
  });
}
