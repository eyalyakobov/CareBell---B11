import { screenLayout, menuButton, escapeHtml } from '../components/ui.js';

// Screen 6: Create a new group garden (not saved for real yet)
export function newGardenScreen(state) {
  const body = state.createdGarden
    ? `<p class="bg-white p-4 text-xl font-bold">The garden "${escapeHtml(state.createdGarden)}" was created!</p>`
    : `
      <form id="new-garden-form" class="w-full bg-white p-6 flex flex-col gap-4 text-xl">
        <label class="flex flex-col gap-2 font-semibold">
          Garden name
          <input name="gardenName" required class="border border-gray-300 p-3" placeholder="e.g. Morning Walk Friends" />
        </label>
        <label class="flex flex-col gap-2 font-semibold">
          Phone number of a member to invite
          <input name="phone" class="border border-gray-300 p-3" placeholder="050-0000000" />
        </label>
      </form>`;

  return screenLayout({
    title: 'New garden',
    content: `
      ${body}
      <div class="w-full flex justify-between">
        ${menuButton('Back', 'home')}
        ${state.createdGarden ? '' : `<button type="submit" form="new-garden-form" class="bg-white px-8 py-3 text-xl font-semibold min-w-40 hover:bg-gray-50 cursor-pointer">Create garden</button>`}
      </div>`,
  });
}
