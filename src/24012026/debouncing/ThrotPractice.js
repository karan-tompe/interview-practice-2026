import React, { useEffect } from "react";

const throttlrFun = (fn, delay) => {
  let lastCall = 0;

  return (...args) => {
    let now = Date.now();
    if (now - lastCall > delay) {
      lastCall = now;
      fn(...args);
    }
  };
};

const ThrotPractice = () => {
  const handleClick = throttlrFun(() => console.log("Hiii Throttle"), 5000);

  return (
    <div>
      <h1>ThrotPractice</h1>
      <button onClick={handleClick}>Click</button>
    </div>
  );
};
export default ThrotPractice;
