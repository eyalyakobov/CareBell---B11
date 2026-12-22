import { useState } from 'react';
import ScreenLayout from '../../shared-components/ScreenLayout.jsx';
import MenuButton from '../../shared-components/MenuButton.jsx';
import NewGardenForm from './NewGardenForm.jsx';
import { isValidGarden } from './newGardenService.js';

// Screen 4: Create a new (group) garden, not saved for real yet
function NewGardenScreen({ onNavigate }) {
  const [gardenName, setGardenName] = useState('');
  const [phone, setPhone] = useState('');
  const [created, setCreated] = useState(false);

  return (
    <ScreenLayout title="New garden">
      {created ? (
        <p className="bg-white p-4 text-xl font-bold">The garden "{gardenName}" was created!</p>
      ) : (
        <NewGardenForm
          gardenName={gardenName}
          phone={phone}
          onNameChange={setGardenName}
          onPhoneChange={setPhone}
        />
      )}

      <div className="w-full flex justify-between">
        <MenuButton text="Back" onClick={() => onNavigate('home')} />
        {!created && <MenuButton text="Create garden" onClick={() => isValidGarden(gardenName) && setCreated(true)} />}
      </div>
    </ScreenLayout>
  );
}
export default NewGardenScreen;
