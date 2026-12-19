import { screenLayout, menuButton } from '../../components/ui.js';

// Screen 6: Create a new group garden (not saved for real yet)
export function newGardenScreen(state) {
  let body = '';
  let createButton = '';

  if (state.createdGarden !== '') {
    body = `<p class="bg-white p-4 text-xl font-bold">The garden was created!</p>`;
  } else {
    body = `
      <div class="w-full bg-white p-6 flex flex-col gap-4 text-xl">
        <label class="flex flex-col gap-2 font-semibold">
          Garden name
          <input id="gardenName" class="border border-gray-300 p-3" placeholder="e.g. Morning Walk Friends" />
        </label>
        <label class="flex flex-col gap-2 font-semibold">
          Phone number of a member to invite
          <input id="phone" class="border border-gray-300 p-3" placeholder="050-0000000" />
        </label>
      </div>`;
    createButton = `<button onclick="createGarden()" class="bg-white px-8 py-3 text-xl font-semibold min-w-40 hover:bg-gray-50 cursor-pointer">Create garden</button>`;
  }

  const content = `
    ${body}
    <div class="w-full flex justify-between">
      ${menuButton('Back', 'home')}
      ${createButton}
    </div>`;
  return screenLayout('New garden', '', content);
}
