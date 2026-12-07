import React from "react";
import RightCard from "./RightCard";

const RightContent = (props) => {
  console.log(props);
  return (
    <div className="right h-full w-3/4 p-6 flex gap-5 overflow-x-auto rounded-4xl">
      {props.users.map((e, idx) => {
        return <RightCard idx={idx+1} img={e.img} intro={e.intro} tag={e.tag}/>
      })}
    </div>
  );
};

export default RightContent;
