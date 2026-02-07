import { useMemo, useState } from 'react'
import './App.css'

function App() {
  const [inputValue, setInputValue] = useState('')
  const [items, setItems] = useState([])
  const [savedItems, setSavedItems] = useState([])

  const canAdd = useMemo(() => inputValue.trim().length > 0, [inputValue])

  const addToDo = (event) => {
    event.preventDefault()
    const trimmed = inputValue.trim()
    if (!trimmed) return
    setItems((prev) => [...prev, trimmed])
    setInputValue('')
  }

  const saveToDo = (value) => {
    setSavedItems((prev) => [...prev, value])
  }

  const removeToDo = (index) => {
    setItems((prev) => prev.filter((_, ind) => ind !== index))
  }

  const deleteToDo = (index) => {
    setSavedItems((prev) => prev.filter((_, ind) => ind !== index))
  }

  return (
    <div id="main-div">
      <div id="input">
        <h1>To Do List</h1>
        <form onSubmit={addToDo}>
          <div className="input-container">
          <input
            type="text"
            id="inp"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            placeholder="Add a task"
            className="input-field"
          />
          <button type="submit" disabled={!canAdd}>
            Add
          </button>
          </div>
        </form>
      </div>

      <div id="output">
        {items.map((item, index) => (
          <div className="todo" key={`${item}-${index}`}>
            <p>{item}</p>
            <button type="button" onClick={() => saveToDo(item)}>
              save
            </button>
            <button type="button" onClick={() => removeToDo(index)}>
              delete
            </button>
          </div>
        ))}
      </div>

      <br />
     
      <div id="output2">
        {savedItems.map((item, index) => (
          <div className="todo" key={`${item}-${index}`}>
            <p>{item}</p>
            <button type="button" onClick={() => deleteToDo(index)}>
              delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
