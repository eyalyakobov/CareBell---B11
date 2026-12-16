import ScreenLayout from '../components/ScreenLayout.jsx';
import MenuButton from '../components/MenuButton.jsx';
import Tree from '../components/Tree.jsx';
import { treeTypes } from '../data/treeTypes.js';

// Screen 6: Choose your tree type (shown the first time you open your garden)
function ChooseTreeScreen({ onChooseTree, onNavigate }) {
  return (
    <ScreenLayout title="Choose your tree" subtitle="Your tree starts as a small sprout and grows with every activity you do">
      <div className="w-full grid grid-cols-2 gap-4">
        {Object.entries(treeTypes).map(([key, tree]) => (
          <button
            key={key}
            className="bg-white flex flex-col items-center p-4 hover:bg-gray-50 cursor-pointer"
            onClick={() => onChooseTree(key)}
          >
            <Tree type={key} growth={60} size={140} />
            <span className="text-xl font-bold mt-2">{tree.name}</span>
          </button>
        ))}
      </div>

      <div className="w-full flex justify-start">
        <MenuButton text="Back" onClick={() => onNavigate('home')} />
      </div>
    </ScreenLayout>
  );
}
export default ChooseTreeScreen;
