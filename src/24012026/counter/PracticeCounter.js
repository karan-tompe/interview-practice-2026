import React, { useState } from "react";

const PracticeCounter = () => {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount((prev) => prev + 1)}>Add</button>
      <button onClick={() => setCount((prev) => prev - 1)}>Substract</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
};

export default PracticeCounter;
