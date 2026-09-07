import React from "react";

const Throttling2 = () => {
  const throttleFun = (fn, delay) => {
    let lastCall = 0;

    return function (...args) {
      const now = Date.now();
      console.log(now);
      if (now - lastCall >= delay) {
        lastCall = now;
        fn(...args);
      }
    };
  };
  const handleClick = throttleFun(() => console.log("Hiiii"), 5000);
  return (
    <div>
      <h1>Throttling part 2</h1>
      <button onClick={handleClick}>click</button>
    </div>
  );
};

export default Throttling2;
