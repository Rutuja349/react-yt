import React from "react";
import Nav2 from "./Nav2";
import { useContext } from "react";
import { themeContextData } from "../context/ThemeContext";


const Navbar = () => {

  const [theme] = useContext(themeContextData);

  return (
    <div className={theme}>
      <h1>Rutuja'sWeb</h1>
      <Nav2 />
    </div>
  );
};

export default Navbar;
