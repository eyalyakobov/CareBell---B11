import { useState } from 'react';
import ScreenLayout from '../components/ScreenLayout.jsx';
import MenuButton from '../components/MenuButton.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import Tree from '../components/Tree.jsx';
import { groupGarden, helpFriendWater } from '../data/fakeData.js';
import { getGrowthStage } from '../data/treeTypes.js';
import { DropIcon } from '../components/Icons.jsx';

// Screen 3: Group garden. One tree per member, a shared milestone,
// and you can help a friend by watering their tree.
function GroupGardenScreen({ myTreeType, myGrowth, onHelpFriend, onNavigate }) {
  const [friendsGrowth, setFriendsGrowth] = useState(
    Object.fromEntries(groupGarden.members.filter(m => !m.isMe).map(m => [m.id, m.growth]))
  );
  const [message, setMessage] = useState('');

  const groupTotal = myGrowth + Object.values(friendsGrowth).reduce((sum, g) => sum + g, 0);

  const waterFriend = (member) => {
    setFriendsGrowth(prev => ({ ...prev, [member.id]: prev[member.id] + helpFriendWater }));
    onHelpFriend(helpFriendWater); // helping others also waters my own tree
    setMessage(`You watered ${member.name}'s tree. Bella will tell them.`);
  };

  return (
    <ScreenLayout
      title={groupGarden.title}
      subtitle={`Garden manager: ${groupGarden.manager} · Garden members: ${groupGarden.members.length}`}
    >
      <ProgressBar
        label={`Next milestone: ${groupGarden.milestone.name}`}
        current={Math.min(groupTotal, groupGarden.milestone.goal)}
        goal={groupGarden.milestone.goal}
      />

      <div className="w-full bg-[#1e4a2c] flex justify-around flex-wrap gap-4 py-6">
        {groupGarden.members.map(member => {
          const type = member.isMe ? (myTreeType || 'apple') : member.treeType;
          const growth = member.isMe ? myGrowth : friendsGrowth[member.id];
          return (
            <div key={member.id} className="flex flex-col items-center">
              <Tree type={type} growth={growth} size={130} />
              <div className="bg-white px-3 py-1 font-bold mt-2 text-center">
                {member.isMe ? 'You' : member.name}
                <div className="text-sm font-normal">{getGrowthStage(growth).name}</div>
              </div>
              {!member.isMe && (
                <button
                  className="bg-white mt-2 px-3 py-1 text-sm font-semibold cursor-pointer"
                  onClick={() => waterFriend(member)}
                >
                  <span className="text-[#235a38]"><DropIcon size={14} /></span> Water
                </button>
              )}
            </div>
          );
        })}
      </div>

      {message && <p className="w-full bg-white p-3 text-lg font-bold text-center">{message}</p>}

      <div className="w-full bg-white p-4">
        <p className="text-xl font-bold mb-2">Recent activity</p>
        <ul className="flex flex-col gap-1">
          {groupGarden.recentActivity.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="w-full flex justify-start">
        <MenuButton text="Back" onClick={() => onNavigate('home')} />
      </div>
    </ScreenLayout>
  );
}
export default GroupGardenScreen;
