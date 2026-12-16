import React from "react";
import Style from './buttonContainer.module.css'

const ButtonContainer = ({onButtonClick}) => {
  const buttonList = [
    "c",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "0",
    "+",
    "-",
    "/",
    "*",
    "=",
    "%"
  ];

  return <div className={Style.displayCal}>
    {buttonList.map((e) => {
        return <button onClick={() => onButtonClick(e)} key={e} className={Style.buttons}>{e}</button>
    })}
  </div>;
};

export default ButtonContainer;
