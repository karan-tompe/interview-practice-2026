import React, { useEffect, useState } from "react";

const Timer = () => {
  const [timer, setTimer] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (isRunning) {
      timer = setInterval(() => {
        setTimer((t) => t + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning]);

  const timerPadFun = (time) => {
    const hr = Math.floor(time / 3600);
    const min = Math.floor(time / 3600) % 60;
    const sec = Math.floor(time % 60);

    const pad = (num) => String(num).padStart(2, "0");

    return `${pad(hr)}hr:${pad(min)}min: ${pad(sec)}sec`;
  };

  const resetFun = () => {
    setIsRunning(false);
    setTimer(0);
  };
  return (
    <div>
      <h1>{timerPadFun(timer)}</h1>
      <button onClick={() => setIsRunning(true)}>Start</button>
      <button onClick={() => setIsRunning(false)}>Stop</button>
      <button onClick={resetFun}>Reset</button>
    </div>
  );
};

export default Timer;
