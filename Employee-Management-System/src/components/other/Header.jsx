
import React from "react";

const Header = (props) => {

  const logOutUser = () => {
    localStorage.removeItem("loggedInUser");
    props.changeUser(null);
  };

  return (
    <div className="flex items-end justify-between">
      <h1 className="text-2xl font-medium">
        Hello <br />
        <span className="font-semibold text-3xl">
          {props.firstName} 🤝
        </span>
      </h1>

      <button
        className="text-white bg-red-600 px-5 py-2 rounded-sm text-lg font-medium active:scale-95"
        onClick={logOutUser}
      >
        Logout
      </button>
    </div>
  );
};

export default Header;
