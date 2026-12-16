import React from "react";
import Display from "./Display";
import ButtonContainer from "./ButtonContainer";
import { useState } from "react";

const App = () => {
  const [calVal, setCalVal] = useState("");

  const onButtonClick = (evt) => {
    if (evt === "c") {
      setCalVal("");
    } else if (evt === "=") {
      const result = eval(calVal);
      setCalVal(result);
    } else {
      const newDisplayVal = calVal + evt;
      setCalVal(newDisplayVal);
    }
  };

  return (
    <div className="displayCal">
      <Display calVal={calVal} setCalVal={setCalVal} />
      <ButtonContainer onButtonClick={onButtonClick} />
    </div>
  );
};

export default App;
