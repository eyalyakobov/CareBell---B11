import ScreenLayout from '../components/ScreenLayout.jsx';
import MenuButton from '../components/MenuButton.jsx';
import { activities } from '../data/fakeData.js';

// Screen 5: Today's activities.
// Bella suggests 1-3 small tasks. Activities are recorded automatically by CareBell,
// so in this prototype the "Go" button stands for doing the activity in CareBell.
function ActivitiesScreen({ recordedToday, onRecord, onNavigate }) {
  // One suggestion of each kind: exercise, social, memories
  const suggestions = activities.filter(a => ['exercise', 'call', 'memory'].includes(a.id));

  return (
    <ScreenLayout title="Today's activities" subtitle="Everything you do in CareBell waters your tree">
      <div className="w-full bg-white p-4 flex flex-col gap-3">
        <p className="text-xl font-bold">👩 Bella suggests for today</p>
        {suggestions.map(activity => (
          <div key={activity.id} className="flex items-center justify-between gap-4 border-t pt-3">
            <div>
              <p className="text-lg font-bold">{activity.name}</p>
              <p className="text-gray-600">
                Waters your tree +{activity.water} 💧{activity.note && ` · ${activity.note}`}
              </p>
            </div>
            <button
              className="bg-[#235a38] text-white text-lg font-bold px-5 py-2 cursor-pointer"
              onClick={() => onRecord(activity)}
            >
              Go
            </button>
          </div>
        ))}
      </div>

      <div className="w-full bg-white p-4">
        <p className="text-xl font-bold mb-2">Recorded today automatically</p>
        {/* Show only the 5 latest so the list stays short */}
        {recordedToday.length === 0 ? (
          <p className="text-gray-600">Nothing yet today, and that's okay 🌱</p>
        ) : (
          <ul className="flex flex-col gap-1">
            {recordedToday.slice(-5).reverse().map((item, i) => (
              <li key={i}>✅ {item.time} · {item.name} (+{item.water} 💧)</li>
            ))}
          </ul>
        )}
      </div>

      <div className="w-full flex justify-start">
        <MenuButton text="Back to garden" onClick={() => onNavigate('myGarden')} />
      </div>
    </ScreenLayout>
  );
}
export default ActivitiesScreen;
