import { screenLayout, menuButton } from '../../components/ui.js';
import { tree } from '../../components/tree.js';
import { treeTypes } from '../../data/treeTypes.js';

// Screen 2: Choose your tree (shown the first time you open your garden)
export function chooseTreeScreen() {
  let cards = '';
  for (const key in treeTypes) {
    cards += `
      <button onclick="chooseTree('${key}')" class="bg-white flex flex-col items-center p-4 hover:bg-gray-50 cursor-pointer">
        ${tree(key, 60, 140)}
        <span class="text-xl font-bold mt-2">${treeTypes[key].name}</span>
      </button>`;
  }

  const content = `
    <div class="w-full grid grid-cols-2 gap-4">${cards}</div>
    <div class="w-full flex justify-start">${menuButton('Back', 'home')}</div>`;
  return screenLayout('Choose your tree', 'Your tree starts as a small sprout and grows with every activity you do', content);
}
