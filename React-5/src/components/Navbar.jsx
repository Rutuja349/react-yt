import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex justify-between bg-cyan-950 items-center text-white px-10 py-4">
      <div>
        <h2 className="text-3xl font-bold">RutujaPawar</h2>
      </div>
      <div className="flex gap-10 text-lg font-semibold ">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/cources">Cources</Link>
        <Link to="/products">Products</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </div>
  );
};

export default Navbar;
