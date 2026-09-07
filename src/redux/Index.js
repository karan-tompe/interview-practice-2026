import React, { useState } from "react";
import {
  increment,
  decrement,
  reset,
  incrementByVal,
} from "./slices/counterSlice";
import { useDispatch, useSelector } from "react-redux";

const Index = () => {
  const [value, setValue] = useState(0);
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  return (
    <div>
      <h1>{count}</h1>
      <input type="number" onChange={(e) => setValue(e.target.value)} />
      <button onClick={() => dispatch(increment())}>Inc</button>
      <button onClick={() => dispatch(decrement())}>Dec</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
      <button onClick={() => dispatch(incrementByVal(Number(value)))}>
        IncByVal
      </button>
    </div>
  );
};

export default Index;
