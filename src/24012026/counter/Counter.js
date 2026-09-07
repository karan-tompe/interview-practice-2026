import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const handleAdd = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
    // it will return value as count+1, not increased by 3 times 

    //     setCount((count) => count + 1);
    // setCount((count) => count + 1);
    // setCount((count) => count + 1);
    // take referance increce by 3 
  };
  const handleSub = () => {
    setCount(count - 1);
  };
  return (
    <div>
      <h1> Count:{count}</h1>
      <button onClick={handleAdd}>Add</button>
      <button onClick={handleSub}>Substract</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
};

export default Counter;
