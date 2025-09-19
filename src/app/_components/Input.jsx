export const Input = (props) => {
  const { inputValue, onChangeInput } = props;
  return (
    <input
      type="text"
      placeholder="Add a task..."
      value={inputValue}
      onChange={onChangeInput}
      className="w-[280px] bg-gray-200 border-1 border-black rounded-md text-black p-2 "
    />
  );
};
