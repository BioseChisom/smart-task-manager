// import React, { useState } from "react";

// function EditTaskModal({ task, updateTask, closeModal }) {

//   const [title, setTitle] = useState(task.title);
//   const [description, setDescription] = useState(task.description);
//   const [status, setStatus] = useState(task.status);
//   const [priority, setPriority] = useState(task.priority);
//   const [dueDate, setDueDate] = useState(task.dueDate);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const updatedTask = {
//       title,
//       description,
//       status,
//       priority,
//       dueDate
//     };

//     updateTask(task.id, updatedTask);
//     closeModal();
//   };

//   return (
//     <div className="modal-overlay">
//       <div className="modal-container">

//         <h2>Edit Task</h2>

//         <form onSubmit={handleSubmit}>

//           <input
//             type="text"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//           />

//           <textarea
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//           />

//           <button type="submit">Save Changes</button>
//           <button type="button" onClick={closeModal}>
//             Cancel
//           </button>

//         </form>

//       </div>
//     </div>
//   );
// }

// export default EditTaskModal;


import React, {useState} from "react";
function EditTaskModal({ task, updateTask , closeModal}){
    const [title, setTitle] = useState(task.title);
    const [description, setDescription] = useState(task.description);
    const [status, setStatus] = useState(task.status);
    const [priority, setPriority] = useState(task.priority);
    const [dueDate, setDueDate] = useState(task.dueDate);


const handleSubmit= (e) => {
    e.preventDefault();

    const updatedTask = {
        title,
        description,
        status,
        priority,
        dueDate,
    };
    updateTask(task.id, updatedTask);
    closeModal();
};

return(
    
        <div className="bg-[#BCD8C1] w-[90%] sm:w-[400px] p-6 rounded-lg shadow-xl">
            {/* bg-red-200 flex flex-col justify-center items-center p-3 text-slate-900 shadow-xl rounded-2xl w-100 */}
            <h2>Edit task</h2>
            <form onSubmit={handleSubmit} className=" flex flex-col gap-10 p-3">

                <input type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className=" border p-2 w-full"
                />

                <input type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                />

                <select 
                placeholder='status'
                value={status}
                 onChange={(e) =>setStatus(e.target.value)}
                 >
                    <option value='' disabled>Select status</option>
                    <option value='todo'>Todo</option>
                    <option value='in progress'>In progress</option>
                    <option value='done'>Done</option>
                </select>

                <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                 >
         <option value='' disabled>Select priority</option>
        <option>low</option>
        <option>medium</option>
        <option>high</option>
      </select>

                <div className="flex justify-between pt-2">
                <button type="submit" className="bg-green-500 rounded" >save</button>
                <button type="button" className="bg-blue-600 rounded" onClick={closeModal}>cancel</button>
</div>
            </form>
        </div>
);
}
export default EditTaskModal;