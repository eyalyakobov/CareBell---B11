import { screenLayout, menuButton, progressBar } from '../../components/ui.js';
import { tree } from '../../components/tree.js';
import { appData } from '../../data/dataService.js';
import { treeTypes, getGrowthStage, getNextStage } from '../../data/treeTypes.js';

// Screen 3: Personal garden. No weekly goal, only progress to the next stage.
export function myGardenScreen(state) {
  const stage = getGrowthStage(state.growth);
  const next = getNextStage(state.growth);

  let top = '';
  if (next !== null) {
    top = progressBar('Next stage: ' + next.name, state.growth - stage.minGrowth, next.minGrowth - stage.minGrowth);
  } else {
    top = `<div class="w-full bg-white p-4 text-xl font-bold text-center">Your tree is fully grown!</div>`;
  }

  const content = `
    ${top}
    <div class="w-full bg-[#1e4a2c] flex flex-col items-center py-6">
      <p class="bg-white px-4 py-2 text-lg font-bold mb-3">${stage.message}</p>
      ${tree(state.treeType, state.growth, 220)}
      <div class="bg-white px-4 py-1 font-bold mt-2">${treeTypes[state.treeType].name} · ${stage.name}</div>
    </div>
    <div class="w-full flex justify-between">
      ${menuButton('Back', 'home')}
      ${menuButton("Today's activities", 'activities')}
    </div>`;
  return screenLayout(appData.myGarden.title, 'Garden members: ' + appData.myGarden.membersCount, content);
}
