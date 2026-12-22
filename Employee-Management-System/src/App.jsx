
import React, { useContext, useEffect, useState } from "react";
import Login from "./components/auth/Login";
import EmployeeDashboard from "./components/dashboard/EmployeeDashboard";
import AdminDashboard from "./components/dashboard/AdminDashboard";
import { AuthContext } from "./context/AuthProvider";

const App = () => {

  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);

  const [userData] = useContext(AuthContext);

  // Restore login after refresh
  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (loggedInUser && userData) {
      try {
        const parsedUser = JSON.parse(loggedInUser);

        if (parsedUser.role === "admin") {
          setUser("admin");
        }
        else if (parsedUser.role === "employee") {
          const employee = userData.find(
            (e) => e.email === parsedUser.email
          );

          if (employee) {
            setUser("employee");
            setLoggedInUserData(employee);
          } else {
            localStorage.removeItem("loggedInUser");
          }
        }
      } catch (err) {
        localStorage.removeItem("loggedInUser", err);
      }
    }
  }, [userData]);

  const handleLogin = (email, password) => {

    // Admin Login
    if (email === "admin@gmail.com" && password === "123") {

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ role: "admin" })
      );

      setUser("admin");
    }

    // Employee Login
    else if (userData) {

      const employee = userData.find(
        (e) => email === e.email && e.password === password
      );

      if (employee) {

        localStorage.setItem(
          "loggedInUser",
          JSON.stringify({
            role: "employee",
            data: "employee",
            email: employee.email
          })
        );

        setUser("employee");
        setLoggedInUserData(employee);

      } else {
        alert("Invalid email or password");
      }

    } else {
      alert("Invalid");
    }
  };

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ""}

      {user === "admin" ? (
        <AdminDashboard changeUser={setUser} />
      ) : user === "employee" && loggedInUserData ? (
        <EmployeeDashboard
          changeUser={setUser}
          data={loggedInUserData}
        />
      ) : null}
    </>
  );
};

export default App;
