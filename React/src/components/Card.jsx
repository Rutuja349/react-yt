import React from "react";
import { Bookmark } from "lucide-react";

const Card = (props) => {

  return (
    <div className="card">
      <div className="top">
        <img src={props.logo} />
        <button className="buttonLight">
          Save <Bookmark />
        </button>
      </div>
      <div className="center">
        <h3>
          {props.company} <span>{props.posted}</span>
        </h3>
        <h2>{props.title}</h2>
        <div className="buttonsgrp">
          <button className="buttonLight">{props.jobType}</button>
          <button className="buttonLight">{props.level}</button>
        </div>
      </div>
      <div className="bottom">
        <div>
          <h3>{props.salary}</h3>
          <p>{props.location}</p>
        </div>
        <div>
          <button className="buttondark">Apply Now</button>
        </div>
      </div>
    </div>
  );
};

export default Card;
