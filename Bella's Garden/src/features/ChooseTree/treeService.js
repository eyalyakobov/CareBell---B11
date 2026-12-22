import { treeTypes } from '../../data/treeTypes.js';

// The trees the user can choose from, as a list
export function getTreeOptions() {
  return Object.entries(treeTypes).map(([key, tree]) => ({ key, name: tree.name }));
}
