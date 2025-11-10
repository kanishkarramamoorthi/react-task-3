import React, { useState } from 'react'
import './Todo.css'
function Todo() {
    const[tasks,settasks]=useState([]);
    const[task,settask]=useState("")
    const addtask=()=>{
    settasks([...tasks,task])
    settask("")
    };
  return (
    <div>
    <>
    <div className='task'><input type="text" value={task} onChange={(c)=>settask(c.target.value)}/>
    <button onClick={addtask}>Add</button></div>
    <ul>
        {tasks.map((i,index)=> (
            <li key={index}>{i}</li>
        ))}
    </ul>
    </>
    </div>
  )
}

export default Todo