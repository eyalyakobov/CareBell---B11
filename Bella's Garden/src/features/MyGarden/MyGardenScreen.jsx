import ScreenLayout from '../../shared-components/ScreenLayout.jsx';
import MenuButton from '../../shared-components/MenuButton.jsx';
import MyGardenDisplay from './MyGardenDisplay.jsx';
import { getStageProgress } from './gardenService.js';
import { myGarden } from '../../data/fakeData.js';
import { treeTypes } from '../../data/treeTypes.js';

// Screen 2: Personal garden. No weekly goal, just progress to the next stage.
function MyGardenScreen({ treeType, growth, onNavigate }) {
  return (
    <ScreenLayout title={myGarden.title} subtitle={`Garden members: ${myGarden.membersCount}`}>
      <MyGardenDisplay
        treeType={treeType}
        treeName={treeTypes[treeType].name}
        growth={growth}
        progress={getStageProgress(growth)}
      />

      <div className="w-full flex justify-between">
        <MenuButton text="Back" onClick={() => onNavigate('home')} />
        <MenuButton text="Today's activities" onClick={() => onNavigate('activities')} />
      </div>
    </ScreenLayout>
  );
}
export default MyGardenScreen;
