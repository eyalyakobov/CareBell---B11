import Tree from '../../shared-components/Tree.jsx';
import { DropIcon } from '../../shared-components/Icons.jsx';
import { getGrowthStage } from '../../data/treeTypes.js';

// One member's tree in the group garden. My own tree has no Water button.
function FriendTree({ name, type, growth, isMe, onWater }) {
  return (
    <div className="flex flex-col items-center">
      <Tree type={type} growth={growth} size={130} />
      <div className="bg-white px-3 py-1 font-bold mt-2 text-center">
        {isMe ? 'You' : name}
        <div className="text-sm font-normal">{getGrowthStage(growth).name}</div>
      </div>
      {!isMe && (
        <button
          className="bg-white mt-2 px-3 py-1 text-sm font-semibold cursor-pointer"
          onClick={onWater}
        >
          <span className="text-[#235a38]"><DropIcon size={14} /></span> Water
        </button>
      )}
    </div>
  );
}
export default FriendTree;
