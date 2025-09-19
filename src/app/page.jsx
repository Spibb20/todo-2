"use client";

import Image from "next/image";
import { Input } from "./_components/Input";
import { Button } from "./_components/Button";
import { List } from "./_components/List";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [todos, setTodos] = useState([]);
  const [filtering, setFiltering] = useState("All");

  const onChangeInput = (e) => {
    setInputValue(e.target.value);
    console.log(e.target.value);
  };
  const clickHandler = () => {
    setTodos([
      ...todos,
      { id: uuidv4(), todoname: inputValue, completed: false },
    ]);
    console.log(todos);
    setInputValue("");
  };

  const deleteHandler = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const deleteHandlerCompleted = () => {
    setTodos(todos.filter((todo) => todo.completed !== true));
  };

  const filtered = todos.filter((todo) => {
    if (filtering === "Active") return !todo.completed;
    if (filtering === "Completed") return todo.completed;
    return true;
  });

  const stateHandler = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const completedCounter = () => {
    let counter = 0;
    for (let i = 0; i < todos.length; i++) {
      if (todos[i].completed === true) {
        counter++;
      }
    }
    return counter;
  };

  const totalCounter = () => {
    return todos.length;
  };

  return (
    <div className="w-full h-screen bg-blue-100 flex justify-center items-center">
      <div className="max-w-[377px] w-[377px] min-h-[290px] bg-white shadow-md shadow-gray-400 rounded-[6px] pt-6 pb-6 pl-4 pr-4 flex flex-col gap-[40px] border-1 border-black ">
        <div className="max-w-[345px] w-[345px] min-h-[187px] flex flex-col gap-5">
          <p className="text-center font-semibold text-[20px] text-black">
            To-Do list
          </p>

          <div className="w-full h-[38px] flex justify-between">
            <Input inputValue={inputValue} onChangeInput={onChangeInput} />
            <Button clickHandler={clickHandler} btnColor="black">
              add
            </Button>
          </div>
          <div className="w-full h-[32px] flex gap-1.5">
            <Button
              clickHandler={() => setFiltering("All")}
              btnColor={filtering === "All" ? "black" : "gray"}
            >
              All
            </Button>
            <Button
              clickHandler={() => setFiltering("Active")}
              btnColor={filtering === "Active" ? "black" : "gray"}
            >
              Active
            </Button>
            <Button
              clickHandler={() => setFiltering("Completed")}
              btnColor={filtering === "Completed" ? "black" : "gray"}
            >
              Completed
            </Button>
          </div>
          {filtered.length > 0 ? (
            <>
              {filtered.map((el) => (
                <List
                  key={el.id}
                  todo={el}
                  deleteHandler={() => {
                    deleteHandler(el.id);
                  }}
                  stateHandler={() => {
                    stateHandler(el.id);
                  }}
                />
              ))}
              <div className="w-full h-[0.5px] bg-black rounded-2xl"></div>
              <div className="flex text-black justify-between pr-4 items-center">
                <p>
                  {completedCounter()} of {totalCounter()} tasks completed
                </p>
                <Button clickHandler={deleteHandlerCompleted} btnColor="p">
                  Clear Completed
                </Button>
              </div>
            </>
          ) : (
            <p className="text-[14px] text-gray-400 text-center">
              No tasks yet. Add one above!
            </p>
          )}
        </div>
        <footer className="flex max-w-[345px] w-[345px] h-[15px] gap-1 items-center justify-center">
          <p className="text-[14px] text-gray-400 text-center">Powered by</p>
          <p className="text-[14px] text-black text-center">Pinecone academy</p>
        </footer>
      </div>
    </div>
  );
}
