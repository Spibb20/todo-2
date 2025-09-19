export const Button = (props) => {
  const { children, btnColor, clickHandler } = props;

  const color = {
    black: "bg-black  ",
    delete:
      "text-red-400 opacity-0 translate-x-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-4 hover:scale-125",
    gray: "bg-gray-200 text-black border-1 hover:bg-gray-400",
    p: "text-red-400",
  };
  return (
    <button
      onClick={clickHandler}
      className={`min-w-[55px] max-w-[160px] rounded-md p-1 ${color[btnColor]}`}
    >
      {children}
    </button>
  );
};
