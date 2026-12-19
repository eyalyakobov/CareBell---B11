// The tree types a user can choose from
export const treeTypes = {
  apple: { name: 'Apple', leaves: ['#3f7a4a', '#4f8f58', '#6aa36a'], fruit: '#e0645a', blossom: '#f7d6e0' },
  orange: { name: 'Orange', leaves: ['#2f6b3a', '#3d8048', '#559959'], fruit: '#f39a2b', blossom: '#ffffff' },
  lemon: { name: 'Lemon', leaves: ['#4a7d3c', '#5c9149', '#76a85c'], fruit: '#f2d43d', blossom: '#fbf6e4' },
  olive: { name: 'Olive', leaves: ['#5f7558', '#728a68', '#8aa07d'], fruit: '#4b3b5a', blossom: '#f3f0c8' },
};

// Five growth stages. The tree grows from activities and never wilts or dies.
export const growthStages = [
  { stage: 1, name: 'Sprout', minGrowth: 0, message: 'A small sprout is coming up' },
  { stage: 2, name: 'Seedling', minGrowth: 10, message: 'Your sprout became a seedling!' },
  { stage: 3, name: 'Tree', minGrowth: 25, message: 'Your seedling grew into a tree!' },
  { stage: 4, name: 'Blossom', minGrowth: 40, message: 'Your tree is blossoming!' },
  { stage: 5, name: 'Fruit', minGrowth: 55, message: 'Your tree is full of fruit!' },
];

// Returns the stage the tree is in now
export function getGrowthStage(growth) {
  let current = growthStages[0];
  for (let i = 0; i < growthStages.length; i++) {
    if (growth >= growthStages[i].minGrowth) {
      current = growthStages[i];
    }
  }
  return current;
}

// Returns the next stage, or null when the tree is fully grown
export function getNextStage(growth) {
  for (let i = 0; i < growthStages.length; i++) {
    if (growthStages[i].minGrowth > growth) {
      return growthStages[i];
    }
  }
  return null;
}
