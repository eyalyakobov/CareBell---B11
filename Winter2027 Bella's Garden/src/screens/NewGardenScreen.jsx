import { useState } from 'react';
import ScreenLayout from '../components/ScreenLayout.jsx';
import MenuButton from '../components/MenuButton.jsx';

// Screen 4: Create a new (group) garden, not saved for real yet
function NewGardenScreen({ onNavigate }) {
  const [gardenName, setGardenName] = useState('');
  const [phone, setPhone] = useState('');
  const [created, setCreated] = useState(false);

  return (
    <ScreenLayout title="New garden">
      {created ? (
        <p className="bg-white p-4 text-xl font-bold">The garden "{gardenName}" was created! 🌱</p>
      ) : (
        <div className="w-full bg-white p-6 flex flex-col gap-4 text-xl">
          <label className="flex flex-col gap-2 font-semibold">
            Garden name
            <input
              className="border border-gray-300 p-3"
              value={gardenName}
              onChange={e => setGardenName(e.target.value)}
              placeholder="e.g. The Levi Family Garden"
            />
          </label>
          <label className="flex flex-col gap-2 font-semibold">
            Phone number of a member to invite
            <input
              className="border border-gray-300 p-3"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="050-0000000"
            />
          </label>
        </div>
      )}

      <div className="w-full flex justify-between">
        <MenuButton text="Back" onClick={() => onNavigate('home')} />
        {!created && <MenuButton text="Create garden" onClick={() => gardenName && setCreated(true)} />}
      </div>
    </ScreenLayout>
  );
}
export default NewGardenScreen;
