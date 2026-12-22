import ScreenLayout from '../../shared-components/ScreenLayout.jsx';
import MenuButton from '../../shared-components/MenuButton.jsx';
import ActivityCard from './ActivityCard.jsx';
import { getSuggestions, sumWater } from './activityService.js';

// Screen 5: Today's activities.
// Bella suggests a few activities as big buttons. CareBell records them automatically,
// so in this prototype pressing a card stands for doing the activity in CareBell.
function ActivitiesScreen({ recordedToday, onRecord, onNavigate }) {
  const waterToday = sumWater(recordedToday);

  return (
    <ScreenLayout title="Today's activities" subtitle="Bella suggests for today">
      <div className="w-full grid grid-cols-2 gap-4">
        {getSuggestions().map(activity => (
          <ActivityCard
            key={activity.id}
            name={activity.name}
            water={activity.water}
            onRecord={() => onRecord(activity)}
          />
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
