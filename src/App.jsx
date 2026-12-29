import { useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const [todos, setTodos] = useState([])

  function handleAdd(e){
    e.preventDefault();
    const trimmed = text.trim
    if(!trimmed) return;

    const newData = {
      id: Date.now(),
      title: trimmed,
      done: false
    }

    setTodos([newTodo, ...todos]);
    setText("");
  }

  function handleToogle(id){
    setTodos(
      todos.map((todo) => 
        todo.id === id ? {...todo, done: !todo.done} : todo
      )
    )
  }

  function handleDelete(id) {
    setTodos(todos.filter((todo) => todo.id === id))
  }

  return (
    <div style={{ maxWidth: 420, margin: '40px aut', fontFamily: 'sans-serif'}}>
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
      <ul 
      style={{listStyle: 'none', padding: 0, marginTop: 20}}>
        {todos.map((todo) =>)
          
        }
      </ul>
    </div>
  )
}

export default App
