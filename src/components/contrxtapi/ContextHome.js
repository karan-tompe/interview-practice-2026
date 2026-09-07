import React, { useState } from "react";
import { Provider } from "react";
import One from "./One";
import Two from "./Two";
import { CounterContex } from "./context";

export const ContextHome = () => {
  const [count, setCount] = useState(0);
  let add = () => {
    setCount(count + 1);
  };
  return (
    <div>
      <CounterContex.Provider value={{ count, add, setCount }}>
        {/* <One /> */}
        <h1>{count}</h1>
        <Two />
      </CounterContex.Provider>
    </div>
  );
};
