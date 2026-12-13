import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Cources from "./Pages/Courses";
import Products from "./Pages/Products";
import Mens from "./Pages/Mens";
import Womens from "./Pages/Womens";
import Kids from "./Pages/Kids";
import NotFound from "./Pages/NotFound";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CourseDetails from "./Pages/CourseDetails";
import Navbar2 from "./components/Navbar2";

const App = () => {
  return (
    <div>
      <Navbar />
      <Navbar2/>
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/cources" element={<Cources />} />
          <Route path="/products" element={<Products />}>
            <Route path="mens" element={<Mens />} />
            <Route path="womens" element={<Womens />} />
            <Route path="kids" element={<Kids />} />
          </Route>
          <Route path="/contact" element={<Contact />} />
          <Route path="/cources/:id" element={<CourseDetails />} />
          <Route path="*" element={<NotFound/>} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
};

export default App;
