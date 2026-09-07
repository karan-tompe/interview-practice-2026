import React, { useEffect, useState } from "react";

const StopWatch = () => {
  const [sec, setSec] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setSec((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (totalSeconds) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = Math.floor(totalSeconds % 60);
    // const hrs = Math.floor(totalSeconds / 3600);
    // const mins = Math.floor((totalSeconds % 3600) / 60);
    // const secs = totalSeconds % 60;
    const pad = (num) => String(num).padStart(2, "0");
    // const pad = (num) => String(num).padStart(2, "0");
    return `${pad(hrs)} hrs:${pad(mins)} min: ${pad(secs)}sec  `;
    // return `${pad(hrs)} hr : ${pad(mins)} min : ${pad(secs)} sec`;
  };

  const setReset = () => {
    setIsRunning(false);
    setSec(0);
  };
  return (
    <div>
      <h1>Time: {formatTime(sec)}</h1>
      <button onClick={() => setIsRunning(true)}>Start</button>
      <button onClick={() => setIsRunning(false)}>Stop</button>
      <button onClick={setReset}>Reset</button>
    </div>
  );
};

export default StopWatch;
