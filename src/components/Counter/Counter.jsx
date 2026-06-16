import { useState } from "react";
import "./Counter.css";

const MAX = 10;

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter">
      <h3 className="counter-title">Compteur</h3>
      <div className="counter-body">
        <button
          className="counter-btn"
          onClick={() => setCount((c) => Math.max(0, c - 1))}
          disabled={count === 0}
        >
          −
        </button>
        <span className={`counter-value ${count === MAX ? "limit" : ""}`}>
          {count}
        </span>
        <button
          className="counter-btn"
          onClick={() => setCount((c) => Math.min(MAX, c + 1))}
          disabled={count === MAX}
        >
          +
        </button>
        <button className="counter-reset" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
      {count === MAX && (
        <p className="counter-limit">⚠️ Limite maximale atteinte ({MAX})</p>
      )}
    </div>
  );
}

export default Counter;
