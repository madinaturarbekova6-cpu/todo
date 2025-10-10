import React, { useEffect, useState } from 'react'
import "./Todo.css"
const Todo = () => {

  const[inputValue, setInputValue] = useState ("");
  const[todo, setTodo] = useState ([]);

  const addTodo = () => {
    let newTodo = {
      id: todo.length + 1,
      name: inputValue
    };

    setInputValue("");
    
    let result = [...todo, newTodo]
    setTodo(result)
    localStorage.setItem("todo", JSON.stringify(result))
    };

    const getTodo = () => {
      let res = JSON.parse(localStorage.getItem("todo")) || [];
      setTodo(res)
    };


    const deleteTodo = (proId) => {
      let res = JSON.parse(localStorage.getItem('todo')) || [];
      res = res.filter((el) => el.id !== proId);
      localStorage.setItem("todo", JSON.stringify(res));
      setTodo(res);
    };

    useEffect(() => {
      getTodo()
    }, [])

  return (
    <div>   

    <div className='todo'>
      <input value={inputValue}
       type="text" 
       onChange={(e) => setInputValue(e.target.value)}/>
       <button onClick={() => addTodo()}>add</button>
    </div>

    <div>
      <div className='list'>
        {todo.map((el) => (
          <>
          <ul>{el.name}</ul>
          <button onClick={() => deleteTodo()}>delete</button>
          </>
        ))}

      </div>
    </div>

    </div>
  )
}

export default Todo

