import React from "react";

const ThrotPractice = () => {
  const throttle = (fn, delay) => {
    let lastCall = 0;

    return (...args) => {
      let now = new Date();
      if (now - lastCall > delay) {
        lastCall = now;
        fn(...args);
      }
    };
  };

  const handleClick = throttle(() => {
    console.log("Button Cliked...");
  }, 5000);
  return (
    <div>
      <button onClick={handleClick}>Click</button>
    </div>
  );
};

export default ThrotPractice;
