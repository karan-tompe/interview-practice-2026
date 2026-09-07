import React, { useCallback, useState } from "react";
import ChildComp from "./ChildComp";

const ParentComp = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");
  console.log("Parent rendered...");

  const handleCallback = useCallback((e) => {
    setText(e.target.value);
  }, []);
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Click</button>

      <ChildComp handleCallback={handleCallback} />
    </div>
  );
};

export default ParentComp;
