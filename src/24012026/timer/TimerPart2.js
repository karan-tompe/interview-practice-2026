import React, { useEffect, useState } from "react";

const TimerPart2 = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (isRunning) {
      timer = setInterval(() => {
        setTime((t) => t + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [time, isRunning]);

  const handleReset = () => {
    setTime(0);
    setIsRunning(false);
  };

  const handleTimer = (time) => {

    const hr = Math.floor(time / 3600);
    const min = Math.floor((time % 3600) / 60);
    const sec = Math.floor(time % 60);

    const pad = (num) => String(num).padStart(2, "0");

    return `${pad(hr)}hrs : ${pad(min)}min : ${pad(sec)}sec`;
  };

  return (
    <div>
      <h1>{handleTimer(time)}</h1>
      <button onClick={() => setIsRunning(true)}>Start</button>
      <button onClick={() => setIsRunning(false)}>Stop</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
};

export default TimerPart2;
