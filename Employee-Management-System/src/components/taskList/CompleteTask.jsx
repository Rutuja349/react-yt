import React from "react";

const CompleteTask = ({data}) => {
  return (
    <div className="shrink-0 h-full w-[300px] bg-green-400 rounded-xl p-5">
      <div className="flex justify-between items-center text-sm">
        <h3 className="bg-red-600 px-3 py-1 rounded font-semibold">{data.category}</h3>
        <h4 className="font-semibold">{data.taskDate}</h4>
      </div>
      <h2 className="mt-5 text-2xl font-semibold ">
        {data.taskTitle}
      </h2>
      <p className="text-md mt-2">
        {data.taskDescription}
      </p>
      <div className="mt-6">
        <button className="bg-green-700 py-2 px-3 text-sm rounded-sm">
          Completed
        </button>
      </div>
    </div>
  );
};

export default CompleteTask;
