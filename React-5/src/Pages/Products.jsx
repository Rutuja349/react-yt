import React from 'react'
import { Link, Outlet } from "react-router-dom";

const Products = () => {
  return (
    <div>
      <div className="flex gap-10 text-lg font-semibold items-center justify-center p-10">
        <Link to="mens">Mens</Link>
        <Link to="womens">Womens</Link>
        <Link to="kids">Kids</Link>
      </div>
      <Outlet/>
    </div>
  )
}

export default Products
