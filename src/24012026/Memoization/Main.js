import React, { useCallback, useState } from "react";
import SubMain from "./SubMain";

const Main = () => {
  const [count, setCount] = useState(0);

  const handleCalllback = useCallback(() => {
    console.log("handleClick;;;");
  }, []);
  console.log("Parent Rerendered...");

  return (
    <div>
      <h1>Count</h1>
      <button onClick={() => setCount(count + 1)}>Add</button>
      <SubMain handleCalllback={handleCalllback} />
    </div>
  );
};

export default Main;
