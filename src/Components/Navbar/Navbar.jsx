import React from "react";
import navlogo from "../../assets/logo.png";
import coins from "../../assets/image.png";
const Navbar = ({ availableBalance }) => {
  return (
    <div className="fixed w-full   top-0 z-50 bg-blue-600 text-white ">
      <div className="navbar max-w-11/12 mx-auto  ">
        <div className="flex-1">
          <a className=" text-xl">
            <img className="w-15" src={navlogo} alt="" />
          </a>
        </div>
        <div className="flex flex-row">
          <button className="flex flex-row items-center justify-between gap-2 btn bg-white rounded-xl ">
            <span>{availableBalance}</span>
            <span>Cr</span>
            <img className="w-6" src={coins} alt="" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
