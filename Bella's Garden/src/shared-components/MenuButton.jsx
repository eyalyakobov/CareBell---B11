// Large white button, used across the whole app
function MenuButton({ text, onClick }) {
  return (
    <button
      className="bg-white px-8 py-3 text-xl font-semibold min-w-40 hover:bg-gray-50 cursor-pointer"
      onClick={onClick}
    >
      {text}
    </button>
  );
}
export default MenuButton;
