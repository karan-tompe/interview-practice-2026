import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addCount, minusCount, resetCount } from "./slice/counterSlice";

const CounterIndex = () => {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter);
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => dispatch(addCount())}>Add</button>
      <button onClick={() => dispatch(minusCount())}>Minus</button>
      <button onClick={() => dispatch(resetCount())}>Reset</button>
    </div>
  );
};

export default CounterIndex;
