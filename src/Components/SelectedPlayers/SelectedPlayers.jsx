import React from "react";
import SelectedPlayer from "./SelectedPlayer";

const SelectedPlayers = ({ purchasedPlayers, removePlayer }) => {
  return (
    <div className="w-10/12 mx-auto my-20">
      {purchasedPlayers.map((player, index) => (
        <SelectedPlayer
          key={index}
          player={player}
          removePlayer={removePlayer}
        ></SelectedPlayer>
      ))}
    </div>
  );
};

export default SelectedPlayers;
