import type { Itodo } from './typs'
import { useState, type ChangeEvent } from 'react'
import './App.scss'
import Input from './components/input/input'
import Todos from './components/Todos/Todos'

function App() {
  const [text, setText] = useState('')
  const [todos, setTodos] = useState<Itodo[]>([])

  const changeText = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value)
  }

  const add = () => {
    if (text.trim() === '') return
    setTodos(prev => [...prev, { id: Date.now(), title: text, isDone: false }])
    setText('')
  }
  const remove = (id: number) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }
  const chek = (id: number) => {
    setTodos(todos.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
          isDone: !todo.isDone
        }
      } else {
        return todo
      }
    }))

  }

  return (
    <div className='porent'>
      <h1>Write about plans․․․</h1>
      <Input text={text} changeText={changeText} add={add} />
      <Todos todos={todos} remove={remove} chek ={chek}  />
    </div>
  )
}

export default App