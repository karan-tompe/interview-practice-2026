// https://jsonplaceholder.typicode.com/${text}
import React, { useEffect, useState } from "react";

const DeboPractice = () => {
  const [input, setInput] = useState("");

  useEffect(() => {
    let timer;

    timer = setTimeout(() => {
      fetch(`// https://jsonplaceholder.typicode.com/${input}`).then((res) =>
        res.json(),
      );
    }, 5000);

    return () => clearTimeout(timer);
  }, [input]);
  return (
    <div>
      <h1>DeboPractice</h1>
      <input type="text" onChange={(e) => setInput(e.target.value)} />
    </div>
  );
};

export default DeboPractice;
