import { Suspense, useState, useEffect } from "react";
import "./App.css";

import AvailablePlayers from "./Components/AvailablePlayers/AvailablePlayers";
import Navbar from "./Components/Navbar/Navbar";
import SelectedPlayers from "./Components/SelectedPlayers/SelectedPlayers";

const fecth = async () => {
  const res = await fetch("/players.json");
  return res.json();
};
const fecthPromise = fecth();

// 🔹 New ToggleBar Component
function ToggleBar({ toggle, setToggle, purchasedPlayers }) {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setShow(false); // scrolling down → hide
      } else {
        setShow(true); // scrolling up → show
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <div
      className={`sticky top-18.5 transition-transform duration-300 ${
        show ? "translate-y-0" : "-translate-y-full"
      } bg-green-600 p-4  z-50 `}
    >
      <div className="flex justify-between items-center max-w-10/12 mx-auto  text-white">
        <div>
          <h1 className="font-bold text-xl">
            {toggle === true
              ? "Available Players"
              : `Selected Player (${purchasedPlayers.length}/6)`}
          </h1>
        </div>
        <div>
          <div className="join">
            <button
              onClick={() => {
                setToggle(true);
              }}
              className={`btn join-item ${toggle === true && "bg-[#E7FE29]"}`}
            >
              Available
            </button>

            <button
              onClick={() => setToggle(false)}
              className={`btn join-item ${toggle === false && "bg-[#E7FE29]"}`}
            >
              Selected <span>({purchasedPlayers.length})</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [toggle, setToggle] = useState(true);
  const [availableBalance, setAvailableBalance] = useState(100);
  const [purchasedPlayers, setPurchasedPlayers] = useState([]);

  const removePlayer = (p) => {
    const filterData = purchasedPlayers.filter(
      (players) => players.playerName !== p.playerName
    );
    setPurchasedPlayers(filterData);
  };

  return (
    <>
      {/* Navbar */}
      <Navbar availableBalance={availableBalance}></Navbar>

      {/* Toggle Bar with scroll behavior */}
      <ToggleBar
        toggle={toggle}
        setToggle={setToggle}
        purchasedPlayers={purchasedPlayers}
      />

      {/* Player Sections */}
      {toggle === true ? (
        <Suspense
          fallback={
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-4 max-w-11/12 mx-auto my-12"
                >
                  <div className="skeleton h-50 w-90"></div>
                  <div className="skeleton h-4 w-28"></div>
                  <div className="skeleton h-4 w-full"></div>
                  <div className="skeleton h-4 w-full"></div>
                </div>
              ))}
            </div>
          }
        >
          <AvailablePlayers
            setAvailableBalance={setAvailableBalance}
            purchasedPlayers={purchasedPlayers}
            setPurchasedPlayers={setPurchasedPlayers}
            availableBalance={availableBalance}
            fecthPromise={fecthPromise}
          ></AvailablePlayers>
        </Suspense>
      ) : (
        <SelectedPlayers
          removePlayer={removePlayer}
          purchasedPlayers={purchasedPlayers}
          setPurchasedPlayers={setPurchasedPlayers}
        ></SelectedPlayers>
      )}
    </>
  );
}

export default App;
