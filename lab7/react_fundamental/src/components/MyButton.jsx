import { useState } from "react";

const MyButton = () => {
  // 1. Array destructuring []
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((count) => count + 1);
  };

  const handleDecrement = () => {
    if (count == 0) return;
    setCount((count) => count - 1);
  };

  return (
    <>
      <h2>Counter: {count}</h2>

      <button
        style={{ height: "50px", width: "100px" }}
        onClick={handleIncrement}
      >
        +
      </button>

      <button
        style={{ height: "50px", width: "100px" }}
        onClick={handleDecrement}
      >
        -
      </button>
    </>
  );
};

export default MyButton;