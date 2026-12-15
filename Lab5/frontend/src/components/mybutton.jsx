export const MyButton = () => {
  const handleClick = () => {
    alert("Button clicked!");
  };
  return (
    <button
      className="cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 active:scale-95"
      onClick={handleClick}
    >
      Click
    </button>
  );
};
