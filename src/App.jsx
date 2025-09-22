import { Suspense, use } from "react";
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

      <div className="flex justify-between items-center max-w-10/12 mx-auto mt-10  ">
        <div>
          <h1 className="font-bold text-xl">Available Players</h1>
        </div>
        <div>
          <div class="join">
            <button class="btn join-item bg-[#E7FE29]">Available</button>

            <button class="btn join-item">
              Selected <span>(0)</span>
            </button>
          </div>
        </div>
      </div>
      {/* Available Players  */}
      <Suspense
        fallback={
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="flex  flex-col gap-4 max-w-11/12 mx-auto my-12"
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
        <AvailablePlayers fecthPromise={fecthPromise}></AvailablePlayers>
      </Suspense>
      {/* Selected Players */}
      <SelectedPlayers></SelectedPlayers>
    </>
  );
}

export default App;
