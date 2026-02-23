import { useState, useRef } from "react";
import "./styles.css";

const FIXED_SEED = 987654321;

function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function App() {
  const rng = useRef(mulberry32(FIXED_SEED));
  const [diceResult, setDiceResult] = useState("-");
  const [coinResult, setCoinResult] = useState("-");
  const [textResult, setTextResult] = useState("Click a button to start!");
  const [showDice, setShowDice] = useState(false);
  const [showCoin, setShowCoin] = useState(false);
  const [diceRotation, setDiceRotation] = useState("");
  const [coinSide, setCoinSide] = useState("");

  const rollDice = () => {
    setShowDice(true);
    setShowCoin(false);

    const value = rng.current();
    const diceNumber = Math.floor(value * 6) + 1;

    const rotations = {
      1: "rotateX(0deg) rotateY(0deg)",
      2: "rotateX(0deg) rotateY(180deg)",
      3: "rotateX(0deg) rotateY(-90deg)",
      4: "rotateX(0deg) rotateY(90deg)",
      5: "rotateX(-90deg) rotateY(0deg)",
      6: "rotateX(90deg) rotateY(0deg)",
    };

    setDiceRotation("rolling");

    setTimeout(() => {
      setDiceRotation(rotations[diceNumber]);
      setTextResult(`Dice rolled: ${diceNumber}`);
      setDiceResult(diceNumber);
    }, 1200);
  };

  const flipCoin = () => {
    setShowCoin(true);
    setShowDice(false);

    const value = rng.current();
    const side = value < 0.5 ? "Heads" : "Tails";

    setCoinSide("flipping");

    setTimeout(() => {
      setCoinSide(side);
      setTextResult(`Coin flipped: ${side}`);
      setCoinResult(side);
    }, 1200);
  };

  return (
    <div className="container">
      <h1>🎲 Fast 3D Dice & Coin 🪙</h1>

      <div className="controls">
        <button onClick={rollDice}>Roll Dice</button>
        <button onClick={flipCoin}>Flip Coin</button>
      </div>

      <div className="result-container">
        {showDice && (
          <div
            className={`dice-container ${diceRotation === "rolling" ? "rolling" : ""}`}
            style={{ transform: diceRotation }}
          >
            <div className="dice front"><div className="dot"></div></div>
            <div className="dice back"><div className="dot"></div><div className="dot"></div></div>
            <div className="dice right"><div className="dot"></div><div className="dot"></div><div className="dot"></div></div>
            <div className="dice left"><div className="dot"></div><div className="dot"></div><div className="dot"></div><div className="dot"></div></div>
            <div className="dice top"><div className="dot"></div><div className="dot"></div><div className="dot"></div><div className="dot"></div><div className="dot"></div></div>
            <div className="dice bottom"><div className="dot"></div><div className="dot"></div><div className="dot"></div><div className="dot"></div><div className="dot"></div><div className="dot"></div></div>
          </div>
        )}

        {showCoin && (
          <div className={`coin-container ${coinSide === "flipping" ? "flipping" : ""}`}>
            <div className={`coin heads ${coinSide === "Heads" ? "" : ""}`}>H</div>
            <div className={`coin tails ${coinSide === "Tails" ? "" : ""}`}>T</div>
          </div>
        )}

        <div id="textResult">{textResult}</div>

        <div className="history">
          <div>Last roll: {diceResult}</div>
          <div>Last flip: {coinResult}</div>
        </div>
      </div>
    </div>
  );
}