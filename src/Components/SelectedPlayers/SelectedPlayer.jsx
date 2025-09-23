import React from "react";
import deleteIcon from "../../assets/Frame.png";
const SelectedPlayer = ({ player, removePlayer }) => {
  const handleRemove = () => {
    removePlayer(player);
  };
  return (
    <div>
      <div className="flex justify-between items-center border-2 border-gray-300 p-2 rounded-2xl mt-4">
        <div className="flex items-center gap-4">
          <img
            src={player.playerImg}
            className="h-[40px] w-[50px] rounded-2xl"
            alt=""
          />
          <div className="flex flex-col  text-left ">
            <h1 className="font-bold text-lg ">{player.playerName}</h1>
            <p className="text-sm text-[#13131360]">{player.battingHand}</p>
          </div>
        </div>
        <div>
          <img
            onClick={handleRemove}
            src={deleteIcon}
            className="cursor-pointer"
            alt="   "
          />
        </div>
      </div>
    </div>
  );
};

export default SelectedPlayer;
