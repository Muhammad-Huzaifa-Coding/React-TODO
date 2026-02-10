import { useState } from "react";

function TodoForm({ addTodo }) {
    const [text, setText] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        addTodo(text);
        setText("");
    };

    return (
        <form className="todo-form" onSubmit={handleSubmit}>

            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Add todo"
            />
            <button>Add</button>
        </form>
    );
}

export default TodoForm;
