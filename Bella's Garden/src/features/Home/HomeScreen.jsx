import ScreenLayout from '../../shared-components/ScreenLayout.jsx';
import MenuButton from '../../shared-components/MenuButton.jsx';

// Screen 1: Home
function HomeScreen({ onNavigate }) {
  return (
    <ScreenLayout title="Bella's Garden">
      <div className="flex flex-col gap-6 mt-6 w-72">
        <MenuButton text="My garden" onClick={() => onNavigate('myGarden')} />
        <MenuButton text="Group garden" onClick={() => onNavigate('groupGarden')} />
        <MenuButton text="New garden" onClick={() => onNavigate('newGarden')} />
      </div>
    </ScreenLayout>
  );
}
export default HomeScreen;
