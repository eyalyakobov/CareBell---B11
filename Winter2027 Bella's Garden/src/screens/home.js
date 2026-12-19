import { screenLayout, menuButton } from '../components/ui.js';

// Screen 1: Home
export function homeScreen() {
  return screenLayout({
    title: "Bella's Garden",
    content: `
      <div class="flex flex-col gap-6 mt-6 w-72">
        ${menuButton('My garden', 'garden')}
        ${menuButton('Group garden', 'group')}
        ${menuButton('New garden', 'new')}
      </div>`,
  });
}
