import React, { use } from "react";

const AvailablePlayer = ({ fecthPromise }) => {
  const promise = use(fecthPromise);
  console.log(promise);
  return <div></div>;
};

export default AvailablePlayer;
