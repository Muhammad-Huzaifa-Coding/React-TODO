import { useState } from "react";

function TodoItem({ todo, updateTodo, deleteTodo, toggleTodo }) {
  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(todo.text);

  const handleSave = () => {
    updateTodo(todo.id, text);
    setEdit(false);
  };

  return (
    <li className="todo-item">
      <div className="todo-left">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />

        {edit ? (
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        ) : (
          <span className={todo.completed ? "completed" : ""}>
            {todo.text}
          </span>
        )}
      </div>

      <div className="todo-actions">
        {edit ? (
          <button className="save" onClick={handleSave}>
            Save
          </button>
        ) : (
          <button className="edit" onClick={() => setEdit(true)}>
            Edit
          </button>
        )}

        <button
          className="delete"
          onClick={() => deleteTodo(todo.id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
