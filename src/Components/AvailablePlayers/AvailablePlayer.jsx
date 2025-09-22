import React from "react";
import userImg from "../../assets/Group.png";
import countryFlag from "../../assets/report 1.png";
const AvailablePlayer = ({ player }) => {
  console.log(player);
  return (
    <div className="">
      <div className="card bg-base-100 w-90 shadow-sm p-4 ">
        <figure className="">
          <img className="rounded-xl w-80" src={player.playerImg} alt="Shoes" />
        </figure>
        <div className="">
          <div className="flex items-center mt-3 gap-2">
            <img src={userImg} alt={userImg} />
            <h2 className="card-title">{player.playerName}</h2>
          </div>
          <div className="flex items-center justify-between  py-2 border-b-2 border-gray-400">
            <div className="flex items-center gap-2">
              <img className="" src={countryFlag} alt="" />
              <h1 className="text-gray-600">{player.playerCountry}</h1>
            </div>
            <button className="btn"> {player.playerRole}</button>
          </div>
          <div className="flex items-center justify-between mt-2">
            <h2 className="font-medium ">Rating</h2>
            <span className="font-medium ">{player.rating}</span>
          </div>
          <div className="flex items-center justify-between mt-2">
            <h2 className="font-medium text-sm">{player.bowlingHand}</h2>
            <h2 className="font-medium text-[#13131370] text-sm">
              {player.battingHand}
            </h2>
          </div>
          <div className="flex items-center justify-between ">
            <h2 className="font-medium ">
              Price: <span>{player.price} Cr</span>
            </h2>
            <button className="border border-gray-400 rounded-md bg-white  py-1 text-sm px-2 cursor-pointer hover:bg-red-500 hover:text-white mt-2">
              Choose Player
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvailablePlayer;
