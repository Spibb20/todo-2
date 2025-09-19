import { Button } from "./Button";

export const List = (props) => {
  const { todo, deleteHandler, stateHandler } = props;
  return (
    <div className="w-full h-auto bg-gray-200 border-1 border-black rounded-md p-4 flex justify-between items-center group relative">
      <div className="flex gap-4 items-center text-black">
        <input
          type="checkbox"
          className="size-5 checked:w-4 accent-black"
          id="listName"
          checked={todo.completed}
          onChange={stateHandler}
        />
        <span
          htmlFor="listName"
          className={`${todo.completed ? "line-through text-gray-400" : ""}`}
        >
          {todo.todoname}
        </span>
      </div>
      <Button btnColor="delete" clickHandler={deleteHandler}>
        X
      </Button>
    </div>
  );
};
