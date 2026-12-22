import { DropIcon } from '../../shared-components/Icons.jsx';

// One suggested activity, as a big button
function ActivityCard({ name, water, onRecord }) {
  return (
    <button
      className="bg-white border-2 border-[#235a38] rounded-2xl p-6 flex flex-col items-center gap-3 cursor-pointer hover:bg-[#e3f3e3]"
      onClick={onRecord}
    >
      <span className="text-2xl font-bold text-center">{name}</span>
      <span className="bg-[#235a38] text-white text-lg font-bold px-4 py-1 rounded-full">
        +{water} <DropIcon />
      </span>
    </button>
  );
}
export default ActivityCard;
