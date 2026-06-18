import React from 'react'

const TaskCard = ({ task, deleteTask, handleEdit,handleDelete }) => {
  const priorityColors = {
    high: "text-red-500",
    medium: "text-amber-400",
    low: "text-green-500",
  };

  return (
    <div className="w-[300px] py-4 bg-slate-200 flex flex-col items-center gap-2 text-slate-900 border border-slate-300 shadow-lg rounded-xl">
      {/* bg-slate-200 flex flex-col items-center justify-center gap-2 p-2 text-slate-900 border border-slate-300 shadow-2xl rounded-2xl */}
      <p className="text-xl font-bold">{task.title}</p>
      <p>{task.description}</p>

      <p className={priorityColors[task.priority]}>
        {task.priority}
      </p>

      <p className="shadow-md rounded uppercase text-sm px-2">
        {task.status}
      </p>

      <p>{task.dueDate}</p>
      <p className="text-sm text-slate-500">{task.createdAt}</p>

      <div className="flex justify-between items-center mt-2 gap-10">
        <button
          onClick={() => handleDelete(task.id)}
          className="bg-red-500 text-white px-3 py-1 mt-2 rounded"
        >
          Delete
        </button>

        <button
          onClick={() => handleEdit(task)}
          className="bg-blue-500 text-white px-3 py-1 mt-2 rounded"
        >
          Edit
        </button>
      </div>
    </div>
  );
};

export default React.memo(TaskCard);
