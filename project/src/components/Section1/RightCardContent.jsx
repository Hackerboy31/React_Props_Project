import React from "react";

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full flex flex-col justify-between p-8">
      <h2 className="bg-white rounded-full text-2xl font-semibold h-12 w-12 flex justify-center items-center">
        {1 + props.id}
      </h2>
      <div>
        <p className="text-shadow-2xs text-lg leading-loose text-white mb-10">
          {props.intro}
        </p>
        <div className="flex justify-between">
          <button
            className={`${props.color} text-white font-medium px-8 py-2 rounded-full`}
          >
            {props.tag}
          </button>
          <button
            className={`${props.color} text-white font-medium px-3 py-2 rounded-full`}
          >
            <i className="ri-arrow-right-up-line"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
