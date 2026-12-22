import ScreenLayout from '../../shared-components/ScreenLayout.jsx';
import MenuButton from '../../shared-components/MenuButton.jsx';
import TreeOption from './TreeOption.jsx';
import { getTreeOptions } from './treeService.js';

// Screen 6: Choose your tree type (shown the first time you open your garden)
function ChooseTreeScreen({ onChooseTree, onNavigate }) {
  return (
    <ScreenLayout title="Choose your tree" subtitle="Your tree starts as a small sprout and grows with every activity you do">
      <div className="w-full grid grid-cols-2 gap-4">
        {getTreeOptions().map(tree => (
          <TreeOption key={tree.key} type={tree.key} name={tree.name} onChoose={() => onChooseTree(tree.key)} />
        ))}
      </div>

      <div className="w-full flex justify-start">
        <MenuButton text="Back" onClick={() => onNavigate('home')} />
      </div>
    </ScreenLayout>
  );
}
export default ChooseTreeScreen;
