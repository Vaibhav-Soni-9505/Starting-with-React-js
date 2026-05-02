import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function Todo() {
  let [todos, settodos] = useState([
    { task: "Sample Task", id: uuidv4(), isDone: false },
  ]);
  let [newtodo, setnewtodo] = useState("");

  let addNewTask = () => {
    if (newtodo.trim() === "") return;
    settodos((prevtodos) => {
      return [...prevtodos, { task: newtodo, id: uuidv4(), isDone: false }];
    });

    setnewtodo("");
  };

  let inputValue = (event) => {
    setnewtodo(event.target.value);
  };

  let deletetodo = (id) => {
    settodos((prevtodos) => prevtodos.filter((todo) => todo.id != id));
  };

  let upperCaseAll = () => {
    settodos((prevtodos) =>
      prevtodos.map((todo) => {
        return {
          ...todo,
          task: todo.task.toUpperCase(),
        };
      }),
    );
  };

  let upperCaseOne = (id) => {
    settodos((prevtodos) =>
      prevtodos.map((todo) => {
        if (todo.id === id) {
          return {
            ...todo,
            task: todo.task.toUpperCase(),
          };
        } else {
          return todo;
        }
      }),
    );
  };

  let markAsDone = (id) => {
    settodos((prevtodos) => {
      return prevtodos.map((todo) => {
        if (todo.id == id) {
          return {
            ...todo,
            isDone: true,
          };
        } else {
          return todo;
        }
      });
    });
  };

  let markAllAsDone = () => {
    settodos((prevtodos) => {
      return prevtodos.map((todo) => {
        return {
          ...todo,
          isDone: true,
        };
      });
    });
  };

  let deleteAllTasks = () => {
    settodos([]);
  };

  return (
    <div>
      <h1>Todo's</h1>
      <input
        type="text"
        placeholder="Enter Your Task"
        value={newtodo}
        onChange={inputValue}
      />
      <button onClick={addNewTask}>Add Task</button>
      <hr />
      <h4>Tasks Todo</h4>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              style={todo.isDone ? { textDecorationLine: "line-through" } : {}}
            >
              {todo.task}
            </span>
            &nbsp;&nbsp;&nbsp;
            <button onClick={() => deletetodo(todo.id)}>Delete</button>
            &nbsp;&nbsp;&nbsp;
            <button onClick={() => upperCaseOne(todo.id)}>UpperCase One</button>
            &nbsp;&nbsp;&nbsp;
            <button onClick={() => markAsDone(todo.id)}>Mark as Done</button>
          </li>
        ))}
      </ul>
      <br />
      <button onClick={upperCaseAll}>UpperCase All</button>
      <br />
      <br />
      <button onClick={markAllAsDone}>Mark All As Done</button>
      <br />
      <br />
      <button onClick={deleteAllTasks}>Delete all Tasks</button>
    </div>
  );
}
