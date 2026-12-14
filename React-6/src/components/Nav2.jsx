import React from "react";
import { useContext } from "react";
import { themeContextData } from "../context/ThemeContext";

const Nav2 = () => {

    const [theme] = useContext(themeContextData);

  return (
    <div className="nav2">
      <h3>Home</h3>
      <h3>About</h3>
      <h3>Gallery</h3>
      <h3>Contact</h3>
      <h3>{theme}</h3>
    </div>
  );
};

export default Nav2;
