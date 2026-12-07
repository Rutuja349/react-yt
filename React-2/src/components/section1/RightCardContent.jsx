import { ArrowRight } from "lucide-react";

const RightCardContent = (props) => {
  return (
    <>
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="absolute top-0 inset-0 left-0 h-full w-full py-6 px-6 flex flex-col justify-between">
        <div className="bg-white text-black rounded-full h-10 w-10 flex justify-center items-center font-bold text-xl">
          {props.idx}
        </div>
        <div>
          <p className="font-medium text-lg mb-10 leading-relaxed text-white">
            {props.intro}
          </p>
          <div className="flex justify-between">
            <button className="bg-blue-600 font-medium px-7 py-2 rounded-full text-white text-lg">
              {props.tag}
            </button>
            <button className="bg-blue-600 font-medium px-3 py-2 rounded-full text-white text-lg">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default RightCardContent;
