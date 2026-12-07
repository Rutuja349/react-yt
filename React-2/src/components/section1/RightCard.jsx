import RightCardContent from "./RightCardContent";

const RightCard = (props) => {
  return (
    <div className="h-full w-80 bg-amber-300 rounded-4xl overflow-hidden relative shrink-0">
      <img
        src={props.img}
        className="h-full object-cover "
      />
      <RightCardContent idx={props.idx} intro={props.intro} tag={props.tag}/>
    </div>
  );
};

export default RightCard;
