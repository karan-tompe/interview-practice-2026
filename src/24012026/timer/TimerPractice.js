import React, { useEffect, useState } from "react";

const TimerPractice = () => {
  const [time, setTime] = useState(0);

  useEffect(() => {
    let timer;

    timer = setInterval(() => {
      setTime((t) => t + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const timerFun = (time) => {
    let hr = Math.floor(time / 3600);
    let min = Math.floor((time % 3600) / 60);
    let sec = Math.floor(time % 60);

    let pad = (str) => String(str).padStart(2, "0");
    return `${pad(hr)}hr:${pad(min)}min:${pad(sec)}sec`;
  };
  return <div>{timerFun(time)}</div>;
};

export default TimerPractice;
