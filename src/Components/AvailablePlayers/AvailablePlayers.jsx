import React, { use } from "react";

import AvailablePlayer from "./AvailablePlayer";

const AvailablePlayers = ({
  fecthPromise,
  setAvailableBalance,
  availableBalance,
  setPurchasedPlayers,
  purchasedPlayers,
}) => {
  const players = use(fecthPromise);

  return (
    <div className="max-w-11/12 mx-auto  ">
      <div className=" max-w-11/12 mx-auto mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 ">
        {players.map((player, index) => (
          <AvailablePlayer
            setAvailableBalance={setAvailableBalance}
            availableBalance={availableBalance}
            purchasedPlayers={purchasedPlayers}
            setPurchasedPlayers={setPurchasedPlayers}
            key={index}
            player={player}
          ></AvailablePlayer>
        ))}
      </div>
    </div>
  );
};

export default AvailablePlayers;
