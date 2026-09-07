import React, { useState } from "react";

const SingleCounter = () => {
  let [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  return (
    <>
      <h1>Counter in Single Component</h1>

      <h2>{count}</h2>
      <button onClick={increment}>ADD</button>
    </>
  );
};
export default SingleCounter;
