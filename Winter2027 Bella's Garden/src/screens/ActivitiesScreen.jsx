import ScreenLayout from '../components/ScreenLayout.jsx';
import MenuButton from '../components/MenuButton.jsx';
import { activities } from '../data/fakeData.js';
import { DropIcon } from '../components/Icons.jsx';

// Screen 5: Today's activities.
// Bella suggests a few activities as big buttons. CareBell records them automatically,
// so in this prototype pressing a card stands for doing the activity in CareBell.
function ActivitiesScreen({ recordedToday, onRecord, onNavigate }) {
  const suggestions = activities.filter(a => ['movement', 'videoCall', 'games', 'bella'].includes(a.id));
  const waterToday = recordedToday.reduce((sum, item) => sum + item.water, 0);

  return (
    <ScreenLayout title="Today's activities" subtitle="Bella suggests for today">
      <div className="w-full grid grid-cols-2 gap-4">
        {suggestions.map(activity => (
          <button
            key={activity.id}
            className="bg-white border-2 border-[#235a38] rounded-2xl p-6 flex flex-col items-center gap-3 cursor-pointer hover:bg-[#e3f3e3]"
            onClick={() => onRecord(activity)}
          >
            <span className="text-2xl font-bold text-center">{activity.name}</span>
            <span className="bg-[#235a38] text-white text-lg font-bold px-4 py-1 rounded-full">
              +{activity.water} <DropIcon />
            </span>
          </button>
        ))}
      </div>

      <div className="w-full bg-white p-4 text-xl font-bold text-center">
        {recordedToday.length === 0
          ? 'No activities yet today'
          : `Today: ${recordedToday.length} activities, +${waterToday} water`}
      </div>

      <div className="w-full flex justify-start">
        <MenuButton text="Back to garden" onClick={() => onNavigate('myGarden')} />
      </div>
    </ScreenLayout>
  );
}
export default ActivitiesScreen;
