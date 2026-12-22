// The form fields. The state is kept in NewGardenScreen.
function NewGardenForm({ gardenName, phone, onNameChange, onPhoneChange }) {
  return (
    <div className="w-full bg-white p-6 flex flex-col gap-4 text-xl">
      <label className="flex flex-col gap-2 font-semibold">
        Garden name
        <input
          className="border border-gray-300 p-3"
          value={gardenName}
          onChange={e => onNameChange(e.target.value)}
          placeholder="e.g. Morning Walk Friends"
        />
      </label>
      <label className="flex flex-col gap-2 font-semibold">
        Phone number of a member to invite
        <input
          className="border border-gray-300 p-3"
          value={phone}
          onChange={e => onPhoneChange(e.target.value)}
          placeholder="050-0000000"
        />
      </label>
    </div>
  );
}
export default NewGardenForm;
