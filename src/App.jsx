import { useState } from "react";
import "./App.css";

const players = [
  { name: "Red", color: "red", start: 0 },
  { name: "Blue", color: "blue", start: 13 },
  { name: "Green", color: "green", start: 26 },
  { name: "Yellow", color: "yellow", start: 39 }
];

const pathLength = 52;

function App() {
  const [positions, setPositions] = useState([0, 0, 0, 0]);
  const [dice, setDice] = useState(1);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [rolling, setRolling] = useState(false);
  const [winner, setWinner] = useState(null);

  const rollDice = () => {
    if (winner) return;

    setRolling(true);

    setTimeout(() => {
      const value = Math.floor(Math.random() * 6) + 1;
      setDice(value);
      movePiece(value);
      setRolling(false);
    }, 500);
  };

  const movePiece = (steps) => {
    const newPositions = [...positions];
    newPositions[currentPlayer] =
      (newPositions[currentPlayer] + steps) % pathLength;

    setPositions(newPositions);

    // Check for winner
    if (newPositions[currentPlayer] === pathLength - 1) {
      setWinner(players[currentPlayer].name);
    } else {
      setTimeout(() => {
        setCurrentPlayer((currentPlayer + 1) % 4);
      }, 600);
    }
  };

  return (
    <div className="container">
      <h1>🎲 Ludo Game</h1>

      {winner ? (
        <h2>{winner} wins the game! 🎉</h2>
      ) : (
        <div className="game-box">
          <div className="board">
            {Array.from({ length: pathLength }).map((_, index) => (
              <div key={index} className="path-cell">
                {positions.map((pos, playerIndex) =>
                  pos === index ? (
                    <div
                      key={playerIndex}
                      className={`piece ${players[playerIndex].color}`}
                    ></div>
                  ) : null
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="panel">
        {!winner && <h2>{players[currentPlayer].name}'s Turn</h2>}

        <div className={`dice ${rolling ? "rolling" : ""}`}>
          {renderDice(dice)}
        </div>

        <button onClick={rollDice} disabled={rolling || winner}>
          Roll Dice
        </button>
      </div>
    </div>
  );
}

function renderDice(number) {
  const dots = {
    1: [4],
    2: [0, 8],
    3: [0, 4, 8],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8]
  };

  return (
    <div className="dice-grid">
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className={dots[number].includes(i) ? "dot" : ""}></div>
      ))}
    </div>
  );
}

export default App;