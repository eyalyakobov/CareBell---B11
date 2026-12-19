import { screenLayout, menuButton, progressBar, dropIcon } from '../components/ui.js';
import { tree } from '../components/tree.js';
import { appData } from '../data/dataService.js';
import { getGrowthStage } from '../data/treeTypes.js';

// Screen 5: Group garden. One tree per member, a shared milestone, and watering a friend.
export function groupGardenScreen(state) {
  const group = appData.groupGarden;
  let trees = '';
  let total = 0;

  for (let i = 0; i < group.members.length; i++) {
    const member = group.members[i];
    let type = member.treeType;
    let growth = state.friendsGrowth[member.id];
    let name = member.name;
    let waterButton = '';

    if (member.isMe) {
      type = state.treeType || 'apple';
      growth = state.growth;
      name = 'You';
    } else {
      waterButton = `
        <button onclick="waterFriend(${member.id})" class="bg-white mt-2 px-3 py-1 text-sm font-semibold cursor-pointer">
          <span class="text-[#235a38]">${dropIcon(14)}</span> Water
        </button>`;
    }
    total += growth;

    trees += `
      <div class="flex flex-col items-center">
        ${tree(type, growth, 130)}
        <div class="bg-white px-3 py-1 font-bold mt-2 text-center">
          ${name}
          <div class="text-sm font-normal">${getGrowthStage(growth).name}</div>
        </div>
        ${waterButton}
      </div>`;
  }

  let message = '';
  if (state.groupMessage !== '') {
    message = `<p class="w-full bg-white p-3 text-lg font-bold text-center">${state.groupMessage}</p>`;
  }

  let recent = '';
  for (let i = 0; i < group.recentActivity.length; i++) {
    recent += `<li>${group.recentActivity[i]}</li>`;
  }

  let milestoneValue = total;
  if (milestoneValue > group.milestone.goal) {
    milestoneValue = group.milestone.goal;
  }

  const content = `
    ${progressBar('Next milestone: ' + group.milestone.name, milestoneValue, group.milestone.goal)}
    <div class="w-full bg-[#1e4a2c] flex justify-around flex-wrap gap-4 py-6">${trees}</div>
    ${message}
    <div class="w-full bg-white p-4">
      <p class="text-xl font-bold mb-2">Recent activity</p>
      <ul class="flex flex-col gap-1">${recent}</ul>
    </div>
    <div class="w-full flex justify-start">${menuButton('Back', 'home')}</div>`;
  return screenLayout(group.title, 'Garden manager: ' + group.manager + ' · Garden members: ' + group.members.length, content);
}
