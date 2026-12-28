import { useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const [todo, setTodos] = useState([])

  function handleAdd(e){
    e.preventDefault();
    const trimmed = text.trim
  }

  return (
    <div style={{ maxWidth: 420, margin: '40px aut', fontFamily: 'sans-serif'}}>
      <h1>Мои задачи</h1>

      <form onSubmit={handleAdd} style={{display: 'flex', gap: 8}}>
        <input 
        type="text" 
        value={text}
        // onChange={(e) => setText}
        placeholder='Новая задача...'
        style={{flex: 1, padding: 8}}
        />
        <button type='submit'>Добавить</button>
      </form>
      <ul>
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
          <input type="checkbox"
          checked={todo.done}
          />
          <span style={{
            flex: 1,
            textDecoration: todo.done ? 'line-through': 'none',
            color: todo.done ? '#888' : '#111',
          }}> todo.title </span>
          <button>Удалить</button>
        </li>
      </ul>
    </div>
  )
}

export default App
