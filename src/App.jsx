import React, { useState, useEffect } from 'react'
import dummyTasks from './store/taskStore'
import TaskCard from './components/TaskCard'
import TaskForm from './components/TaskForm';
import {useMemo } from 'react';
import EditTaskModal from './components/Modal';
// import Modal from './components/Modal';

const App = () => {
  const [todoList, setTodoList] = useState(() => {
    const savedTasks = localStorage.getItem('tasks') 
    return savedTasks ? JSON.parse(savedTasks) : dummyTasks
  });
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(todoList))
  }, [todoList])


  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
   const [priorityFilter, setPriorityFilter] = useState('all');
   const [dueDateFilter, setDueDateFilter] = useState('all');
   const [sortBy, setSortBy] = useState('none');
   const [searchTerm, setSearchTerm] = useState('');
   const [debouncedSearch, setDebouncedSearch] = useState('');


    useEffect(() =>{
    const timer =setTimeout(() => {
      setDebouncedSearch(searchTerm);
    },500);
    return () => {
      clearTimeout(timer);
    };
  },[searchTerm]);



  const filteredTasks = useMemo(() => {
  return todoList.filter((task) => {
    const statusMatch =
      statusFilter === "all" || task.status === statusFilter;

    const priorityMatch =
      priorityFilter === "all" || task.priority === priorityFilter;

    const searchMatch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase());

    // Due Date
    let dueDateMatch = true;

    if (dueDateFilter !== "all" && task.dueDate) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const taskDate = new Date(task.dueDate);

      if (!isNaN(taskDate)) {
        taskDate.setHours(0, 0, 0, 0);

        if (dueDateFilter === "today") {
          dueDateMatch =
            taskDate.getTime() === today.getTime();
        }

        if (dueDateFilter === "overdue") {
          dueDateMatch = taskDate < today;
        }
      } else {
        dueDateMatch = false;
      }
    }

    return statusMatch && priorityMatch && dueDateMatch && searchMatch;
  });
}, [todoList, statusFilter, priorityFilter, dueDateFilter, searchTerm]);


  const sortedTasks = useMemo(() => {
  return [...filteredTasks].sort((a, b) => {
    if (sortBy === "date") return new Date(a.dueDate) - new Date(b.dueDate);

    if (sortBy === "priority") {
      const priorityOrder = { high: 1, medium: 2, low: 3 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }

    if (sortBy === "status") {
      const statusOrder = { todo: 1, "in progress": 2, done: 3 };
      return statusOrder[a.status] - statusOrder[b.status];
    }

    return 0;
  });
}, [filteredTasks, sortBy]); 

// add task
  const addTask = (newTask) =>{
     setTodoList([...todoList, newTask])
   
  }

  // delete
  const handleDelete = (id) => {
  const confirmed = window.confirm("Are you sure you want to delete this task?");
  if (confirmed) {
    setTodoList(todoList.filter(task => task.id !== id));
  }
};


  const deleteTask = (id) => {
    const filteredTasks = todoList.filter((task) => task.id !==id)

    setTodoList(filteredTasks)
  }

  // edit
  const handleEdit = (task) =>{
    setEditingTask(task);
    setIsModalOpen(true);
  }

  // update
  const updateTask = (id, updatedData) =>{
    const updatedList = todoList.map((task) =>
      task.id ===id ? {...task, ...updatedData} : task 
  )
  setTodoList(updatedList)

    }

// const filteredTasks = todoList.filter((task) => {
//   // Status
//   const statusMatch =
//     statusFilter === "all" || task.status === statusFilter;

//   // Priority
//   const priorityMatch =
//     priorityFilter === "all" || task.priority === priorityFilter;

//   // Due Date
//   let dueDateMatch = true;

//   if (dueDateFilter !== "all" && task.dueDate) {
//     const today = new Date();
//     today.setHours(0, 0, 0, 0);

//     const taskDate = new Date(task.dueDate);

//     // If invalid date, skip filtering
//     if (!isNaN(taskDate)) {
//       taskDate.setHours(0, 0, 0, 0);

//       if (dueDateFilter === "today") {
//         dueDateMatch =
//           taskDate.getTime() === today.getTime();
//       }

//       if (dueDateFilter === "overdue") {
//         dueDateMatch = taskDate < today;
//       }
//     } else {
//       dueDateMatch = false;
//     }
//   }

//   return statusMatch && priorityMatch && dueDateMatch;
// });



  return(
    <div className="min-h-screen w-full px-4 py-6 flex flex-col items-center gap-5 ">
      {/* body flex flex-col justify-center items-center */}
         <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-6'> SMART TASK MANAGER</h1>

         <div className="flex flex-col w-1/2 justify-center gap-5 lg:flex-row">
          {/* flex gap-4 mb-4 */}
          <select value={priorityFilter}
          onChange={(e) =>
            setPriorityFilter(e.target.value)}
            className= 'border p-2 rounded'
            >
            <option value='all'>priority</option>
            <option value='high'>high</option>
            <option value='medium'>medium</option>
            <option value='low'>low</option>
            </select>
{/* status */}
            <select value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value)
            }
            className='border p-2 rounded'
            >
              <option value='all'>status</option>
              <option value='todo'>Todo</option>
               <option value='in progress'>In progress</option>
                <option value='done'>Done</option>
            </select>

            <select value={dueDateFilter}
            onChange={(e) => setDueDateFilter(e.target.value)}
            className='border p-2 rounded' 
            >
              <option value='all'>Due Date</option>
               <option value='today'>Today</option>
                <option value='overdue'>Overdue</option>
            </select>

             <select
  value={sortBy}
  onChange={(e) => setSortBy(e.target.value)}
  className="border p-2 rounded"
>
  <option value="all" disabled>Sort By</option>
  <option value="date">Due Date</option>
  <option value="priority">Priority</option>
  <option value="status">Status</option>
</select>
         </div>
         
          <div className=''>
         <input type='text' 
         placeholder='Search task......' 
         value = {searchTerm}
         onChange = {(e) => setSearchTerm(e.target.value)}
         className='w-full border p-2 rounded ' />
         </div>
            
            {/* border-0 border-b-2 */}
          {/* <button onClick={addTask}>add task</button>  */}

        

         {/* {todoList.map((todoList) => (
          <p key={todoList.id}>{todoList.title}</p>
         ))} */}

         {/* </div> */}
        
         <TaskForm addTask={addTask}/>

         {/* {todoList.map((task) => (
  <div key={task.id} className="border p-3 mb-3">
    <h3 className="font-bold">{task.title}</h3>
    <p>{task.description}</p>
    <p>Status: {task.status}</p>
    <p>Priority: {task.priority}</p>
    <p>Due: {task.dueDate}</p>
  </div>
)
)} */}


{/* <TaskForm todoList = {todoList} setTodoList={setTodoList} /> */}
         <div className="w-full p-10 max-w-6xl border border-slate-300 shadow-xl  rounded-lg  flex flex-wrap justify-center gap-4 bg-[#BCD8C1]">
          {/* container border-2 border-slate-300 shadow-xl rounded px-10 flex justify-center gap-2 flex-wrap */}
          {/* container border-2 border-slate-300 shadow-xl rounded px-10 flex justify-center gap-2 flex-wrap */}
          {/* grid grid-cols-5 gap-2 shadow-xl rounded px-10 border-2 border-slate-300 */}
            {sortedTasks.map((task) => (
              <TaskCard
               key ={task.id} 
               task={task} 
               deleteTask={deleteTask} 
               handleEdit={handleEdit}
               handleDelete={handleDelete}
 />
))}

        {isModalOpen && (
          <div className="bg-slate-950 opacity-90 flex justify-center items-center w-screen h-screen absolute top-0 left-0 z-20">
            
            {/* w-screen h-screen z-20 absolute top-0 left-0 */}
              <EditTaskModal
                task={editingTask}
                updateTask={updateTask}
                closeModal={() => setIsModalOpen(false)}
              />
          </div>
)}

         </div>
        
    </div>


 
  );
};
export default App