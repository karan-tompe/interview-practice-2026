import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const handedAdd = () => {
    setCount(count + 1);
  };
  const handedMinus = () => {
    if (count > 0) {
      setCount(count - 1);
    } else {
      setCount(0);
    }
  };
  return (
    <div>
      <h1>{count < 0 ? 0 : count}</h1>
      <button onClick={handedAdd}>ADD</button>
      <button onClick={handedMinus}>Minus</button>
    </div>
  );
};

export default Counter;
