// Progress bar for the weekly goal
function ProgressBar({ label, current, goal }) {
  const percent = Math.min(100, Math.round((current / goal) * 100));
  return (
    <div className="w-full bg-white p-4">
      <div className="flex justify-between text-xl font-bold mb-3">
        <span>{label}</span>
        <span>{current}/{goal}</span>
      </div>
      <div className="w-full h-6 bg-gray-200">
        <div className="h-6 bg-[#235a38]" style={{ width: `${percent}%` }}></div>
      </div>
    </div>
  );
}
export default ProgressBar;
