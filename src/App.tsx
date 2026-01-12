import { useState } from "react";
import "./App.css";

const Child = ({ onSelect }: { onSelect: () => void }) => {
  console.log("🔴 Child rendered");

  return (
    <>
      <p>Child</p>
      <button onClick={onSelect}>Select</button>
    </>
  );
};

function App() {
  const [count, setCount] = useState(0);

  console.log("🟢 Parent rendered");

  const handleSelect = () => {
    console.log("Item selected");
  };

  return (
    <>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount((c) => c + 1)}>
        Increment Count
      </button>

      <Child onSelect={handleSelect} />
    </>
  );
}

export default App;
