import React, { useCallback, useEffect, useRef, useState } from "react";

const Usecallback = () => {
  const [count, setCount] = useState(0);

  let prevRef = useRef();

  const rederFun = useCallback(() => {
    console.log("clicked");
  }, []);
  console.log("App redered");

  useEffect(() => {
    if (prevRef.current) {
      console.log(prevRef.current === rederFun);
    }

    prevRef.current = rederFun;
  }, [rederFun]);
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Click</button>
      <button onClick={() => rederFun()}>Click</button>
    </div>
  );
};

export default Usecallback;
