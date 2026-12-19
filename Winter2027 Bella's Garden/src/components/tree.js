import { treeTypes, getGrowthStage } from '../data/treeTypes.js';

// Places for the flowers or fruit on a grown tree
const spots = [
  [70, 60], [120, 45], [160, 70], [55, 100], [100, 95],
  [145, 105], [80, 130], [125, 135], [170, 125], [100, 60],
];

// Draws a tree as SVG: sprout -> seedling -> tree -> blossom -> fruit
export function tree(type, growth, size) {
  const colors = treeTypes[type];
  const stage = getGrowthStage(growth).stage;
  const dark = colors.leaves[0];
  const mid = colors.leaves[1];
  const light = colors.leaves[2];
  let shape = '';

  if (stage === 1) {
    shape = `
      <rect x="108" y="175" width="4" height="35" fill="#5b8a3c"/>
      <ellipse cx="98" cy="178" rx="12" ry="6" fill="${mid}" transform="rotate(-25 98 178)"/>
      <ellipse cx="122" cy="172" rx="12" ry="6" fill="${light}" transform="rotate(25 122 172)"/>`;
  } else if (stage === 2) {
    shape = `
      <rect x="106" y="140" width="8" height="70" fill="#7a5233"/>
      <circle cx="110" cy="130" r="28" fill="${mid}"/>
      <circle cx="100" cy="122" r="16" fill="${light}"/>`;
  } else if (stage === 3) {
    shape = `
      <rect x="101" y="130" width="18" height="80" fill="#7a5233"/>
      <circle cx="110" cy="100" r="50" fill="${dark}"/>
      <circle cx="85" cy="108" r="32" fill="${mid}"/>
      <circle cx="135" cy="108" r="32" fill="${mid}"/>
      <circle cx="110" cy="80" r="32" fill="${light}"/>`;
  } else {
    // Stage 4 has flowers, stage 5 has fruit
    let dots = '';
    for (let i = 0; i < spots.length; i++) {
      const x = spots[i][0];
      const y = spots[i][1];
      if (stage === 4) {
        dots += `<circle cx="${x}" cy="${y}" r="6" fill="${colors.blossom}" stroke="#e8a6b8" stroke-width="1"/>`;
        dots += `<circle cx="${x}" cy="${y}" r="2" fill="#f2c94c"/>`;
      } else {
        dots += `<circle cx="${x}" cy="${y}" r="7" fill="${colors.fruit}"/>`;
      }
    }
    shape = `
      <rect x="98" y="130" width="24" height="80" fill="#7a5233"/>
      <circle cx="110" cy="85" r="70" fill="${dark}"/>
      <circle cx="75" cy="95" r="45" fill="${mid}"/>
      <circle cx="145" cy="95" r="45" fill="${mid}"/>
      <circle cx="110" cy="60" r="45" fill="${light}"/>
      ${dots}`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 220 220">${shape}</svg>`;
}
