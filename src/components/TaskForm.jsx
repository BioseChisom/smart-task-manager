// import React from 'react'

// function TaskForm({setTodoList}){
//   return (  
//     <div className='border border-slate-900 '>
//       <form action="" className='flex flex-col'>
//         <input type="text" placeholder='title' className='border border-slate-500'/>
//         <input type="text" placeholder='description' className='border border-slate-500'/>
//         <select>
//           <option>Todo</option>
//           <option>In progress</option>
//           <option>Done</option>
//         </select>
//         <button type='submit'> Add task</button>
//         {/* <input type="text" className='border border-slate-500'/>
//         <input type="text" className='border border-slate-500'/>
//         <input type="text" className='border border-slate-500'/>
//         <input type="text" className='border border-slate-500'/>
//         <input type="text" className='border border-slate-500'/> */}
        
//         </form>
//     </div>
//   )
// }

// export default TaskForm


import { useState } from "react"

function TaskForm({ addTask }) {
  const [title, setTitle] = useState("")
 const [description, setDescription] = useState("")
  const [status, setStatus] = useState("")
 const [priority, setPriority] = useState("")
 const [dueDate, setDuedate] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!title || !description || !dueDate) {
      alert("please fill all required fields")
      return
    }

    const newTask = {
      id: Date.now().toString(),
      title,
      description,
      status,
      priority,
      dueDate,
      createdAt: new Date().toISOString(),
    }

    addTask(newTask)

    setTitle("")
    setDescription('')
    setStatus("")
    setPriority('')
    setDuedate('')
  }

  return (
  <div  className="border border-black  bg-white text-black shadow-2xl w-80 rounded-xl flex justify-center items-center p-2  justify-items-center gap-5">
    <form onSubmit={handleSubmit} className="mb-6 space-y-3 flex flex-1 flex-col items-center justify-center gap-2">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 w-full"
      />

{/* description */}
       <textarea 
       placeholder="Description"
       value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border p-2 w-full"
      />
{/* status */}
      <select
        placeholder='status'
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="border p-2 w-full"
      >
        <option value='' disabled>Select status</option>
        <option value='todo'>Todo</option>
        <option value='in progress'>In progress</option>
        <option value='done'>Done</option>
      </select>

{/* priority */}
       <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="border p-2 w-full"
      >
         <option value='' disabled>Select priority</option>
        <option>low</option>
        <option>medium</option>
        <option>high</option>
      </select>

{/* duedate */}
       <input
        type="date"
        value={dueDate}
        onChange={(e) => setDuedate(e.target.value)}
        className="border p-2 w-full"
      />
   
      <button type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded-sm "
      >
        Add Task
      </button>
    </form>
</div>
  )
}

export default TaskForm