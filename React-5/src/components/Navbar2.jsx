import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar2 = () => {
  let navigate = useNavigate();
  return (
    <div>
      <button
        className="bg-blue-800 text-white font-bold text-lg m-2 px-6 py-2 rounded-sm active:scale-95"
        onClick={() => {
          navigate("/");
        }}
      >
        Back to Home
      </button>
      <button
        className="bg-blue-800 text-white font-bold text-lg m-2 px-6 py-2 rounded-sm active:scale-95"
        onClick={() => {
          navigate(-1);
        }}
      >
        Previous
      </button>
      <button
        className="bg-blue-800 text-white font-bold text-lg m-2 px-6 py-2 rounded-sm active:scale-95"
        onClick={() => {
          navigate(+1);
        }}
      >
        Next
      </button>
    </div>
  );
};

export default Navbar2;
