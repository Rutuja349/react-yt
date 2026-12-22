import React from "react";
import Header from "../other/Header";
import CreateTask from "../other/CreateTask";
import AllTasks from "../other/AllTasks";

const AdminDashboard = (props) => {
  return (
    <div className="min-h-screen w-full bg-[#111] p-5 md:p-10 text-white">
      <Header
        changeUser={props.changeUser}
        firstName="Admin"
      />
      <CreateTask/>
      <AllTasks/>
    </div>
    
  );
};

export default AdminDashboard;
