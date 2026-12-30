import { useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const [todos, setTodos] = useState([])

  function handleAdd(e){
    e.preventDefault();
    const trimmed = text.trim()
    if(!trimmed) return;

    const newDate = {
      id: Date.now(),
      title: trimmed,
      done: false
    }

    setTodos([newDate, ...todos]);
    setText("");
  }

  function handleToggle(id){
    setTodos(
      todos.map((todo) => 
        todo.id === id ? {...todo, done: !todo.done} : todo
      )
    )
  }

  function handleDelete(id) {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  return (
    <div style={{ maxWidth: 420, margin: '40px auto', fontFamily: 'sans-serif'}}>
      <h1>Мои задачи</h1>

      <form onSubmit={handleAdd} style={{display: 'flex', gap: 8}}>
        <input 
        type="text" 
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder='Новая задача...'
        style={{flex: 1, padding: 8}}
        />
        <button type='submit'>Добавить</button>
      </form>
      <ul style={{listStyle: 'none', padding: 0, marginTop: 20}}>
        {todos.map((todo) =>(
          <li
          key={todo.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 0',
              borderBottom: '1px solid #eee'
            }}
          >
            <input type='checkbox'
            checked={todo.done}
            onChange={() => handleToggle(todo.id)}
            />
            <span
            style={{
              flex: 1,
              textDecoration: todo.done ? 'line-through' : 'none',
              color: todo.done ? '#888' : '#111',
            }}
            >
              {todo.title}
            </span>
            <button onClick={() => handleDelete(todo.id)}>Удалить</button>
          </li>
         ))} 
      </ul>
    </div>
  )
}

export default App
