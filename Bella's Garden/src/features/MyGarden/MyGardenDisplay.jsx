import ProgressBar from '../../shared-components/ProgressBar.jsx';
import Tree from '../../shared-components/Tree.jsx';

// Shows the tree and the progress to the next stage
function MyGardenDisplay({ treeType, treeName, growth, progress }) {
  const { stage, nextStage, current, goal } = progress;

  return (
    <>
      {nextStage ? (
        <ProgressBar label={`Next stage: ${nextStage.name}`} current={current} goal={goal} />
      ) : (
        <div className="w-full bg-white p-4 text-xl font-bold text-center">
          Your tree is fully grown!
        </div>
      )}

      <div className="w-full bg-[#1e4a2c] flex flex-col items-center py-6">
        <p className="bg-white px-4 py-2 text-lg font-bold mb-3">{stage.message}</p>
        <Tree type={treeType} growth={growth} />
        <div className="bg-white px-4 py-1 font-bold mt-2">
          {treeName} · {stage.name}
        </div>
      </div>
    </>
  );
}
export default MyGardenDisplay;
