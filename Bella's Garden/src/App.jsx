import { useState } from 'react';
import './App.css';
import ComponentSwitcher from './ComponentSwitcher.jsx';

// Keeps the shared state. ComponentSwitcher shows the current screen.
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

  return (
    <ComponentSwitcher
      screen={screen}
      treeType={treeType}
      growth={growth}
      recordedToday={recordedToday}
      onNavigate={navigate}
      onChooseTree={chooseTree}
      onGrow={grow}
      onRecord={recordActivity}
    />
  );
}

export default App;
