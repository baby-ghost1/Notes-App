import React, { useState } from 'react';
import { Heart } from "lucide-react";
import HeartFill from 'remixicon-react/HeartFillIcon';


const App = () => {
  const [task, setTask] = useState('');
  const [details, setDetails] = useState('');
  const [addTask, setAddTask] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();

    const trimmedTask = task.trim();
    const trimmedDetails = details.trim();

    if (!trimmedTask) return; 

    setAddTask(prev => [
      ...prev,
      { id: Date.now(), task: trimmedTask, details: trimmedDetails },
    ]);

    setTask('');
    setDetails('');
  }

  const deleteNote =(id)=> {
  setAddTask(prev => prev.filter(note => note.id !== id));
};


  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
    <div className="flex-1 flex items-start justify-center py-12">
      <div className="flex flex-col lg:flex-row gap-8 w-full max-w-5xl px-4">
       
        <form
          onSubmit={handleSubmit}
          className="flex flex-col bg-white p-8 rounded-2xl shadow-xl w-full lg:w-96"
        >
          <h1 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
            Add a Note
          </h1>

          <input
            type="text"
            placeholder="Enter task"
            className="font-medium p-3 mb-4 border border-gray-300 rounded-xl w-full focus:outline-none focus:ring-1 focus:ring-blue-400"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <textarea
            placeholder="Enter details"
            className="p-3 mb-4 border border-gray-300 rounded-xl w-full h-28 resize-none focus:outline-none focus:ring-1 focus:ring-blue-400"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 active:scale-95 text-white font-semibold py-2 rounded-xl shadow-md transition duration-200 cursor-pointer"
          >
            Add Note
          </button>
        </form>

        <div className="w-full bg-white p-6 rounded-2xl shadow-inner lg:flex-1">
          <h2 className="text-2xl font-bold mb-4">Recent Tasks</h2>

          {addTask.length === 0 ? (
            <p className="text-gray-500">No notes yet — add your first one!</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-[60vh] overflow-auto">
              {addTask.map((elem) => (
                <div
                  key={elem.id}
                  className="p-3 h-40 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between"
                >
                  <h3 className="font-semibold text-gray-800 mb-2 truncate">
                    {elem.task}
                  </h3>

                  <p className="text-sm text-gray-600 line-clamp-6 overflow-hidden">
                    {elem.details ||<span className="text-gray-400">No details</span>}
                  </p>
                  <button 
                  onClick={() => deleteNote(elem.id)} 
                  className='w-full cursor-pointer active:scale-95 py-1 text-xs bg-red-600 text-white rounded font-bold'>
                    Delete
                  </button>

                </div>
              ))}
            </div>
          )}
        </div>
      </div>  
    </div>

    <footer className="w-full text-black font-semibold py-4 mt-8 flex justify-center items-center text-sm">
      <p className="flex items-center gap-1">
        &copy; {new Date().getFullYear()} All rights reserved | Made with{" "}
        <HeartFill size={16} color="#ff4d4f" /> by Ravi
      </p>
    </footer>

    </div>
    
  );
};

export default App;
