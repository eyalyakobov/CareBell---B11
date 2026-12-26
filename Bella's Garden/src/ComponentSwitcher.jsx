import HomeScreen from './features/Home/HomeScreen.jsx';
import MyGardenScreen from './features/MyGarden/MyGardenScreen.jsx';
import GroupGardenScreen from './features/GroupGarden/GroupGardenScreen.jsx';
import NewGardenScreen from './features/NewGarden/NewGardenScreen.jsx';
import ActivitiesScreen from './features/Activities/ActivitiesScreen.jsx';
import ChooseTreeScreen from './features/ChooseTree/ChooseTreeScreen.jsx';

// Shows the current screen. The state itself is kept in App.
function ComponentSwitcher({
  screen, treeType, growth, recordedToday, friendsGrowth,
  onNavigate, onChooseTree, onHelpFriend, onRecord,
}) {
  const screens = {
    home: <HomeScreen onNavigate={onNavigate} />,
    chooseTree: <ChooseTreeScreen onChooseTree={onChooseTree} onNavigate={onNavigate} />,
    myGarden: <MyGardenScreen treeType={treeType} growth={growth} onNavigate={onNavigate} />,
    groupGarden: (
      <GroupGardenScreen
        myTreeType={treeType}
        myGrowth={growth}
        friendsGrowth={friendsGrowth}
        onHelpFriend={onHelpFriend}
        onNavigate={onNavigate}
      />
    ),
    newGarden: <NewGardenScreen onNavigate={onNavigate} />,
    activities: (
      <ActivitiesScreen recordedToday={recordedToday} onRecord={onRecord} onNavigate={onNavigate} />
    ),
  };

  return screens[screen];
}

export default ComponentSwitcher;
