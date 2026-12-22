import React, { useState } from "react";

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email, password);

    setEmail("");
    setPassword("");
  };

  return (
    <div className="h-screen w-full flex items-center justify-center">
      <div className="border-2 border-emerald-300 rounded-2xl">
        <form
          onSubmit={(e) => submitHandler(e)}
          className="flex flex-col items-center justify-center p-20"
        >
          <input
            type="email"
            placeholder="Enter Your Email"
            className="border-2 border-emerald-300 rounded-full py-3 px-10 outline-none text-xl"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter Your Password"
            className="border-2 border-emerald-300 rounded-full py-3 px-10 outline-none text-xl mt-3 mb-3"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className="bg-emerald-600 text-white rounded-full py-3 px-10 text-xl mt-2 w-full font-semibold">
            Log in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
