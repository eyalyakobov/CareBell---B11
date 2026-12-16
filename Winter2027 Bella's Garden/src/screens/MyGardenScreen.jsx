import ScreenLayout from '../components/ScreenLayout.jsx';
import MenuButton from '../components/MenuButton.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import Tree from '../components/Tree.jsx';
import { myGarden } from '../data/fakeData.js';
import { treeTypes, getGrowthStage, getNextStage } from '../data/treeTypes.js';

// Screen 2: Personal garden. No weekly goal, just progress to the next stage.
function MyGardenScreen({ treeType, growth, onNavigate }) {
  const stage = getGrowthStage(growth);
  const nextStage = getNextStage(growth);

  return (
    <ScreenLayout title={myGarden.title} subtitle={`Garden members: ${myGarden.membersCount}`}>
      {nextStage ? (
        <ProgressBar
          label={`Next stage: ${nextStage.name}`}
          current={growth - stage.minGrowth}
          goal={nextStage.minGrowth - stage.minGrowth}
        />
      ) : (
        <div className="w-full bg-white p-4 text-xl font-bold text-center">
          Your tree is fully grown! {treeTypes[treeType].fruitIcon}
        </div>
      )}

      <div className="w-full bg-[#1e4a2c] flex flex-col items-center py-6">
        <p className="bg-white px-4 py-2 text-lg font-bold mb-3">{stage.message}</p>
        <Tree type={treeType} growth={growth} />
        <div className="bg-white px-4 py-1 font-bold mt-2">
          {treeTypes[treeType].name} · {stage.name}
        </div>
      </div>

      <div className="w-full flex justify-between">
        <MenuButton text="Back" onClick={() => onNavigate('home')} />
        <MenuButton text="Today's activities" onClick={() => onNavigate('activities')} />
      </div>
    </ScreenLayout>
  );
}
export default MyGardenScreen;
