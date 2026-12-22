import { useState } from 'react';
import ScreenLayout from '../../shared-components/ScreenLayout.jsx';
import MenuButton from '../../shared-components/MenuButton.jsx';
import ProgressBar from '../../shared-components/ProgressBar.jsx';
import FriendTree from './FriendTree.jsx';
import { initFriends, calcGroupTotal, waterFriend } from './groupService.js';
import { groupGarden, helpFriendWater } from '../../data/fakeData.js';

// Screen 3: Group garden. One tree per member, a shared milestone,
// and you can help a friend by watering their tree.
function GroupGardenScreen({ myTreeType, myGrowth, onHelpFriend, onNavigate }) {
  const [friendsGrowth, setFriendsGrowth] = useState(initFriends(groupGarden.members));
  const [message, setMessage] = useState('');

  const groupTotal = calcGroupTotal(myGrowth, friendsGrowth);

  const handleWater = (member) => {
    setFriendsGrowth(prev => waterFriend(prev, member.id, helpFriendWater));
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
        {groupGarden.members.map(member => (
          <FriendTree
            key={member.id}
            name={member.name}
            type={member.isMe ? (myTreeType || 'apple') : member.treeType}
            growth={member.isMe ? myGrowth : friendsGrowth[member.id]}
            isMe={member.isMe}
            onWater={() => handleWater(member)}
          />
        ))}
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
