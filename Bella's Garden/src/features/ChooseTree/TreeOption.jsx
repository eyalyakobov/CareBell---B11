import Tree from '../../shared-components/Tree.jsx';

// One tree the user can choose
function TreeOption({ type, name, onChoose }) {
  return (
    <button
      className="bg-white flex flex-col items-center p-4 hover:bg-gray-50 cursor-pointer"
      onClick={onChoose}
    >
      <Tree type={type} growth={60} size={140} />
      <span className="text-xl font-bold mt-2">{name}</span>
    </button>
  );
}
export default TreeOption;
