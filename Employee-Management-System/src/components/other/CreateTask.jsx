import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {
  const [userData, setUserData] = useContext(AuthContext);

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    const newTask = {
      taskTitle,
      taskDescription,
      taskDate,
      category,
      newTask: true,
      completed: false,
      failed: false,
      active: false,
    };

    const updatedData = userData.map((elem) => {
      if (elem.firstName === assignTo) {
        return {
          ...elem,
          tasks: [...elem.tasks, newTask],
          taskNumbers: {
            ...elem.taskNumbers,
            newTask: elem.taskNumbers.newTask + 1,
          },
        };
      }

      return elem;
    });

    setUserData(updatedData);

    localStorage.setItem("employees", JSON.stringify(updatedData));

    setTaskTitle("");
    setTaskDescription("");
    setTaskDate("");
    setAssignTo("");
    setCategory("");
  };

  return (
    <div className="mt-8 bg-[#1c1c1c] p-6 md:p-8 rounded-2xl border border-gray-800 shadow-xl">
      {/* Heading */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">Create New Task</h2>
      </div>

      <form
        className="flex flex-col gap-6"
        onSubmit={(e) => {
          submitHandler(e);
        }}
      >
        {/* Input fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Task Title */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Task Title
            </label>
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="Make a UI design"
              className="w-full bg-[#111] border border-gray-700 rounded-lg py-3 px-4 text-white placeholder:text-gray-500 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
            />
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Date
            </label>
            <input
              type="date"
              value={taskDate}
              onChange={(e) => setTaskDate(e.target.value)}
              className="w-full bg-[#111] border border-gray-700 rounded-lg py-3 px-4 text-white outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
            />
          </div>

          {/* Assign To */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Assign To
            </label>
            <input
              type="text"
              value={assignTo}
              onChange={(e) => setAssignTo(e.target.value)}
              placeholder="Employee Name"
              className="w-full bg-[#111] border border-gray-700 rounded-lg py-3 px-4 text-white placeholder:text-gray-500 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Category
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Design, Development, etc."
              className="w-full bg-[#111] border border-gray-700 rounded-lg py-3 px-4 text-white placeholder:text-gray-500 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Description
          </label>
          <textarea
            rows={5}
            placeholder="Enter task description..."
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            className="w-full bg-[#111] border border-gray-700 rounded-lg py-3 px-4 text-white placeholder:text-gray-500 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition resize-none"
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-end border-t border-gray-700 pt-6">
          <button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-semibold py-3 px-8 rounded-lg transition duration-200"
          >
            + Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
