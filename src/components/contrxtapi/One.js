import React, { useContext } from "react";
import { CounterContex } from "./context";

const One = () => {
  const { count, setCount } = useContext(CounterContex);
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>ADD</button>
    </div>
  );
};

export default One;
