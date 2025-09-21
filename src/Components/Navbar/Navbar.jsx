import React from "react";
import navlogo from "../../assets/logo.png";
import coins from "../../assets/image.png";
const Navbar = () => {
  return (
    <div>
      <div className="navbar max-w-11/12 mx-auto my-5 ">
        <div className="flex-1">
          <a className=" text-xl">
            <img className="w-15" src={navlogo} alt="" />
          </a>
        </div>
        <div className="flex flex-row">
          <button className="flex flex-row items-center justify-between gap-2 btn bg-white rounded-xl ">
            <span>0</span>
            <span>Coins</span>
            <img className="w-6" src={coins} alt="" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
