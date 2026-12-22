import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTasks = () => {
  const [userData] = useContext(AuthContext);

  return (
    <div className="bg-[#1c1c1c] p-5 mt-5 rounded-2xl border border-gray-800 shadow-xl">
      <div className="bg-red-400 py-2 px-4 mb-2 rounded flex justify-between">
        <h2 className="font-medium text-lg w-1/5">Employee Name</h2>
        <h2 className="font-medium text-lg w-1/5">New Tasks</h2>
        <h2 className="font-medium text-lg w-1/5">Active Tasks</h2>
        <h2 className="font-medium text-lg w-1/5">Completed</h2>
        <h2 className="font-medium text-lg w-1/5">Failed</h2>
      </div>
      {userData.map((elem, idx) => {
        return (
          <div
            key={idx}
            className="border-1 border-white py-2 px-4 mb-2 rounded flex justify-between hover:bg-gray-950"
          >
            <h2 className="font-medium text-lg w-1/5 text-yellow-300">
              {elem.firstName}
            </h2>
            <h2 className="font-medium text-lg w-1/5 text-blue-400">
              {elem.taskNumbers.newTask}
            </h2>
            <h2 className="font-medium text-lg w-1/5">
              {elem.taskNumbers.active}
            </h2>
            <h2 className="font-medium text-lg w-1/5 text-green-500">
              {elem.taskNumbers.completed}
            </h2>
            <h2 className="font-medium text-lg w-1/5 text-red-500">
              {elem.taskNumbers.failed}
            </h2>
          </div>
        );
      })}
    </div>
  );
};

export default AllTasks;
