import { Suspense } from "react";
import "./App.css";

import AvailablePlayers from "./Components/AvailablePlayers/AvailablePlayers";
import Navbar from "./Components/Navbar/Navbar";
import SelectedPlayers from "./Components/SelectedPlayers/SelectedPlayers";
const fecth = async () => {
  const res = await fetch("/players.json");
  return res.json();
};

function App() {
  const fecthPromise = fecth();
  return (
    <>
      {/* nav ber */}
      <Navbar></Navbar>

      {/* Available Players  */}
      <Suspense
        fallback={<span className="loading loading-infinity loading-xl"></span>}
      >
        <AvailablePlayers fecthPromise={fecthPromise}></AvailablePlayers>
      </Suspense>
      {/* Selected Players */}
      <SelectedPlayers></SelectedPlayers>
    </>
  );
}

export default App;
