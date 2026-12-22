import { useState, useEffect } from "react";

import "./App.css";

function App() {

  const [input, setInput] = useState("");
  const [deadline, setDeadline] = useState("");
  const [todos, setTodos] = useState([]);
  // const [todoCount,  setTodoCount] = useState(0)

  // editing states
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [editDeadline, setEditDeadline] = useState("");
  
  // toast notific.. states
  const [toast, setToast] = useState("");
  const [notifiedIds, setNotifiedIds] = useState([]);

  // adding a new todo
  const addTodo = (e) => {
    e.preventDefault();

    if (input.trim() && deadline) {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          text: input.trim(),
          deadline: deadline,
          completed: false,
        },
      ]);

      setTodoCount(prev => prev+1)

      setInput("");
      setDeadline("");
    }
  };

  // deleting a todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // marking todo chekcbox
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  // editing a todo
  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
    setEditDeadline(todo.deadline);
  };

  // save edited todo
  const saveEdit = (id) => {
    if (editText.trim() && editDeadline) {
      setTodos(
        todos.map((todo) =>
          todo.id === id
            ? {
                ...todo,
                text: editText.trim(),
                deadline: editDeadline,
              }
            : todo,
        ),
      );

      setEditingId(null);
      setEditText("");
      setEditDeadline("");
    }
  };

  // checking for overdue tasks
  useEffect(() => {
    const checkOverdue = () => {
      const overdueTodo = todos.find(
        (todo) =>
          !todo.completed &&
          new Date(todo.deadline).getTime() <= Date.now() &&
          !notifiedIds.includes(todo.id),
      );

      if (overdueTodo) {
        setToast(`Task overdue: ${overdueTodo.text}`);

        setNotifiedIds((prev) => [...prev, overdueTodo.id]);
      }
    };

    checkOverdue();

    const interval = setInterval(checkOverdue, 30000);

    return () => clearInterval(interval);
  }, [todos, notifiedIds]);

  // autohiding tasks
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast("");
    }, 4000);

    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-950 p-4">
      <div className="bg-white shadow-lg rounded-3xl p-8 md:p-12 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-6">
          REACT TODO LIST
        </h1>

        <h2>No. of Todo: {todos.length}</h2>

        {/* toast notification  */}
        {toast && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-center font-semibold">
            ⚠️ {toast}
          </div>
        )}

        {/* Add Todo Form */}
        <form onSubmit={addTodo} className="mb-6 space-y-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="Add a new todo"
            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2"
            required
          />

          <div className="flex gap-2">
            <input
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              type="datetime-local"
              className="grow min-w-0 border px-3 py-2 rounded-lg"
              required
            />

            <button
              type="submit"
              className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600"
            >
              Add
            </button>
          </div>
        </form>

        {/* Todo List */}
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="p-3 rounded-lg bg-slate-100 border border-gray-200"
            >
              {editingId === todo.id ? (
                /* Edit Mode */

                <div className="space-y-3">
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="w-full border p-2 rounded-lg"
                  />

                  <input
                    type="datetime-local"
                    value={editDeadline}
                    onChange={(e) => setEditDeadline(e.target.value)}
                    className="w-full border p-2 rounded-lg"
                  />

                  <div className="flex gap-2">
                    <button
                      onClick={() => saveEdit(todo.id)}
                      className="bg-green-500 text-white px-3 py-2 rounded-lg"
                    >
                      Save
                    </button>

                    <button
                      onClick={() => setEditingId(null)}
                      className="bg-gray-500 text-white px-3 py-2 rounded-lg"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                    className="mt-1 h-5 w-5"
                  />

                  <div className="grow min-w-0">
                    <p
                      className={`font-medium break-words ${
                        todo.completed
                          ? "line-through text-gray-500"
                          : "text-gray-800"
                      }`}
                    >
                      {todo.text}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      Deadline: {new Date(todo.deadline).toLocaleString()}
                    </p>

                    {!todo.completed &&
                      new Date(todo.deadline).getTime() <= Date.now() && (
                        <p className="text-red-600 text-sm font-semibold mt-1">
                          Overdue!
                        </p>
                      )}

                    {todo.completed && (
                      <p className="text-green-600 text-sm mt-1">Completed</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => startEdit(todo)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

        {todos.length === 0 && (
          <p className="text-center text-gray-400 mt-6">
            No tasks yet.. Add your first todo!
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
