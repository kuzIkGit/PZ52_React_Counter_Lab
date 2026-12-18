import { useState } from "react";
export default function Counter() {
  const [count, setCount] = useState(0);
  const increase = (step) => setCount(prev => Math.min(10, prev + step));
  const decrease = () => setCount(prev => Math.max(0, prev - 1));
  const reset = () => setCount(0);
  return (
    <section className="panel" style={{ maxWidth: 600 }}>
      <h2>Счётчик</h2>
      <div className="counter" aria-live="polite">
        {count}
      </div>
      <div className="toolbar">
        <button onClick={decrease} disabled={count === 0}>−1</button>
        <button onClick={() => increase(1)} disabled={count === 10}>+1</button>
        <button onClick={() => increase(2)} disabled={count === 10}>+2</button>
        <button className="secondary" onClick={reset}>
          Сброс
        </button>
      </div>
      <p className="status" role="status">
        {count === 10 ? "Достигнут максимум" : "Допустимый диапазон: 0–10"}
      </p>
    </section>
  );
}
