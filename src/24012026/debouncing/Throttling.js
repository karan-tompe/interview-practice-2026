import React from "react";

const throttleFun = (fn, deplay) => {
  let lastCall = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastCall >= deplay) {
      lastCall = now;
      fn(...args);
    }
  };
};

const Throttling = () => {
  const handleClick = throttleFun(() => {
    console.log("clicked");
  }, 5000);

  return (
    <div>
      <button onClick={handleClick}>Add</button>
    </div>
  );
};

export default Throttling;
