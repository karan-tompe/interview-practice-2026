import React, { useContext } from "react";
import { CounterContex } from "./context";

const Two = () => {
  let { count, add, setCount } = useContext(CounterContex);
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>ADD</button>
    </div>
  );
};

export default Two;
