import React, { useState } from "react";
import TwoCompCounter from "./TwoCompCounter";

const DualCounter = () => {
  let [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  return (
    <>
      <h1>Counter in Dual Component</h1>

      <h2>kkkkkkkkkkkkk:{count}</h2>
      {/* <button onClick={increment}>ADD</button> */}
      <TwoCompCounter increment={increment} />
    </>
  );
};
export default DualCounter;
