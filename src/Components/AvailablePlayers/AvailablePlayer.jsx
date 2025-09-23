import React from "react";
import userImg from "../../assets/Group.png";
import countryFlag from "../../assets/report 1.png";

const AvailablePlayer = ({
  player,
  setAvailableBalance,
  availableBalance,
  setPurchasedPlayers,
  purchasedPlayers,
}) => {
  // ✅ derive isSelected from purchasedPlayers
  const isSelected = purchasedPlayers.some(
    (p) => p.playerName === player.playerName
  );

  const handleSelected = (playerData) => {
    const playerPrice = playerData.price;

    // ✅ check for balance
    if (playerPrice > availableBalance) {
      alert("Not enough Money");
      return;
    }

    // ✅ check for max 6 players
    if (purchasedPlayers.length >= 6) {
      alert("You can only select up to 6 players.");
      return;
    }

    // ✅ update parent states
    setAvailableBalance((availableBalance - playerPrice).toFixed(2));
    setPurchasedPlayers([...purchasedPlayers, playerData]);
  };

  return (
    <div>
      <div className="card bg-base-100 w-90 shadow-sm p-4">
        <figure>
          <img
            className="rounded-xl w-80"
            src={player.playerImg}
            alt={player.playerName}
          />
        </figure>

        <div>
          <div className="flex items-center mt-3 gap-2">
            <img src={userImg} alt="user" />
            <h2 className="card-title">{player.playerName}</h2>
          </div>

          <div className="flex items-center justify-between py-2 border-b-2 border-gray-400">
            <div className="flex items-center gap-2">
              <img src={countryFlag} alt="flag" />
              <h1 className="text-gray-600">{player.playerCountry}</h1>
            </div>
            <button className="btn">{player.playerRole}</button>
          </div>

          <div className="flex items-center justify-between mt-2">
            <h2 className="font-medium">Rating</h2>
            <span className="font-medium">{player.rating}</span>
          </div>

          <div className="flex items-center justify-between mt-2">
            <h2 className="font-medium text-sm">{player.bowlingHand}</h2>
            <h2 className="font-medium text-[#13131370] text-sm">
              {player.battingHand}
            </h2>
          </div>

          <div className="flex items-center justify-between">
            <h2 className="font-medium">
              Price: <span>{player.price} Cr</span>
            </h2>
            <button
              disabled={isSelected}
              onClick={() => handleSelected(player)}
              className={`border border-gray-400 rounded-md bg-white py-1 text-sm px-2 mt-2
                ${
                  isSelected
                    ? "opacity-50 cursor-not-allowed"
                    : "cursor-pointer hover:bg-gray-100"
                }`}
            >
              {isSelected ? "Selected" : "Choose Player"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvailablePlayer;
