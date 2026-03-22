import React from "react";

const CornerBrackets = () => {
  return (
    <>
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gray-400" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-gray-400" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-gray-400" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gray-400" />
    </>
  );
};

export default CornerBrackets;
