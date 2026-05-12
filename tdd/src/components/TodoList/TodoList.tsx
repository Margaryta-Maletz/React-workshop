import { useState, type FormEvent } from 'react'
import './TodoList.css'

export type Todo = {
  id: number
  text: string
  done: boolean
}

let nextId = 1

function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [text, setText] = useState('')

  const handleAdd = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    setTodos((prev) => [...prev, { id: nextId++, text: trimmed, done: false }])
    setText('')
  }

  const toggle = (id: number) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    )

  const remove = (id: number) =>
    setTodos((prev) => prev.filter((t) => t.id !== id))

  return (
    <section className="todo-list" aria-label="Todo list">
      <h3>Todo List</h3>
      <form onSubmit={handleAdd} className="todo-form">
        <label htmlFor="todo-input" className="visually-hidden">
          New todo
        </label>
        <input
          id="todo-input"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>

      {todos.length === 0 ? (
        <p className="todo-empty">No todos yet</p>
      ) : (
        <ul>
          {todos.map((t) => (
            <li key={t.id} className={t.done ? 'done' : ''}>
              <label>
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => toggle(t.id)}
                  aria-label={`toggle ${t.text}`}
                />
                <span>{t.text}</span>
              </label>
              <button
                type="button"
                aria-label={`remove ${t.text}`}
                onClick={() => remove(t.id)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default TodoList

