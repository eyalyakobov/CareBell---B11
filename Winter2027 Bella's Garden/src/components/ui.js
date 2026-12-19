// Shared UI pieces. Each function returns an HTML string, so every screen looks the same.

// Escapes text typed by the user before it goes into HTML
export function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

// Frame for every screen: grey background and light green panel
export function screenLayout({ title, subtitle = '', content }) {
  return `
    <div class="min-h-screen bg-gray-100 flex justify-center p-6">
      <div class="w-full max-w-2xl bg-[#effdef] p-8 flex flex-col items-center gap-6">
        <div class="text-center">
          <h1 class="text-3xl font-bold">${title}</h1>
          ${subtitle ? `<p class="mt-2 font-semibold">${subtitle}</p>` : ''}
        </div>
        ${content}
      </div>
    </div>`;
}

// Large white button. data-nav tells the router which screen to open.
export function menuButton(text, nav) {
  return `<button data-nav="${nav}" class="bg-white px-8 py-3 text-xl font-semibold min-w-40 hover:bg-gray-50 cursor-pointer">${text}</button>`;
}

export function progressBar(label, current, goal) {
  const percent = Math.min(100, Math.round((current / goal) * 100));
  return `
    <div class="w-full bg-white p-4">
      <div class="flex justify-between text-xl font-bold mb-3">
        <span>${label}</span><span>${current}/${goal}</span>
      </div>
      <div class="w-full h-6 bg-gray-200">
        <div class="h-6 bg-[#235a38]" style="width:${percent}%"></div>
      </div>
    </div>`;
}

export function dropIcon(size = 16) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="inline-block align-[-2px]" fill="currentColor"><path d="M12 2.5C9 7 6 10.3 6 14a6 6 0 0 0 12 0c0-3.7-3-7-6-11.5z"/></svg>`;
}
