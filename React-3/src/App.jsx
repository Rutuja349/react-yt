import React from "react";
import { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    let copyTask = [...task];
    copyTask.push({ title, details });
    setTask(copyTask);

    setDetails("");
    setTitle("");
  };

  const deleteFun = (index) => {
    // console.log(index);
    let copyTask = [...task];
    copyTask.splice(index, 1);
    setTask(copyTask);
  };

  return (
    <div className="h-screen lg:flex">
      <form
        className="flex flex-col lg:w-1/2 gap-4 p-10 items-start"
        onSubmit={(e) => {
          submitHandler(e);
        }}
      >
        <h2 className="text-3xl font-bold">Add Notes</h2>
        <input
          type="text"
          name="name"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
          id="name"
          placeholder="Add Name"
          className="p-5 border-2 rounded-2xl w-full font-medium"
        />
        <textarea
          name="details"
          id="details"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
          placeholder="Add Details"
          className="py-3 px-5 border-2 h-30 rounded-2xl font-medium w-full"
        ></textarea>
        <button className="active:scale-95 py-3 px-5 bg-white text-black rounded-2xl font-medium w-full">
          Add Note
        </button>
      </form>
      <div className="lg:w-1/2 bg-gray-950 p-10 overflow-x-scroll">
        <h2 className="text-3xl font-bold">Your Notes</h2>

        <div className="flex flex-wrap gap-5 pt-5">
          {task.map((e, index) => {
            return (
              <div
                key={index}
                className="flex flex-col justify-between py-12 px-7 min-h-75 w-52 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] text-black bg-cover bg-top"
              >
                <div>
                  <h3 className="font-bold text-xl mb-3">{e.title}</h3>
                  <p className="font-medium text-md text-gray-500">
                    {e.details}
                  </p>
                </div>
                <div>
                  <button
                    onClick={() => {
                      deleteFun(index);
                    }}
                    className="bg-red-500 text-white py-2 w-full mt-5 active:scale-90 font-medium rounded "
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
