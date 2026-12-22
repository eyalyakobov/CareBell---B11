import { getGrowthStage, getNextStage } from '../../data/treeTypes.js';

// The current stage, and the progress to the next one (nextStage is null when fully grown)
export function getStageProgress(growth) {
  const stage = getGrowthStage(growth);
  const nextStage = getNextStage(growth);
  return {
    stage,
    nextStage,
    current: growth - stage.minGrowth,
    goal: nextStage ? nextStage.minGrowth - stage.minGrowth : 0,
  };
}
