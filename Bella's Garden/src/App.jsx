import { useState } from 'react';
import './App.css';
import HomeScreen from './features/Home/HomeScreen.jsx';
import MyGardenScreen from './features/MyGarden/MyGardenScreen.jsx';
import GroupGardenScreen from './features/GroupGarden/GroupGardenScreen.jsx';
import NewGardenScreen from './features/NewGarden/NewGardenScreen.jsx';
import ActivitiesScreen from './features/Activities/ActivitiesScreen.jsx';
import ChooseTreeScreen from './features/ChooseTree/ChooseTreeScreen.jsx';

// Simple navigation between screens with useState
function App() {
  const [screen, setScreen] = useState('home');
  const [treeType, setTreeType] = useState(null); // null = no tree chosen yet
  const [growth, setGrowth] = useState(0);        // new trees start as a sprout
  const [recordedToday, setRecordedToday] = useState([]);

  // First visit to "My garden" goes to choosing a tree
  const navigate = (target) => {
    if (target === 'myGarden' && !treeType) {
      setScreen('chooseTree');
    } else {
      setScreen(target);
    }
  };

  const chooseTree = (type) => {
    setTreeType(type);
    setScreen('myGarden');
  };

  const grow = (amount) => setGrowth(prev => prev + amount);

  // CareBell records the activity automatically and the tree gets water
  const recordActivity = (activity) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setRecordedToday(prev => [...prev, { name: activity.name, water: activity.water, time }]);
    grow(activity.water);
  };

  const screens = {
    home: <HomeScreen onNavigate={navigate} />,
    chooseTree: <ChooseTreeScreen onChooseTree={chooseTree} onNavigate={navigate} />,
    myGarden: <MyGardenScreen treeType={treeType} growth={growth} onNavigate={navigate} />,
    groupGarden: (
      <GroupGardenScreen myTreeType={treeType} myGrowth={growth} onHelpFriend={grow} onNavigate={navigate} />
    ),
    newGarden: <NewGardenScreen onNavigate={navigate} />,
    activities: (
      <ActivitiesScreen
        recordedToday={recordedToday}
        onRecord={recordActivity}
        onNavigate={navigate}
      />
    ),
  };

  return screens[screen];
}

export default App;
