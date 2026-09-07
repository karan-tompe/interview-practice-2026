// https://jsonplaceholder.typicode.com/posts/${value}

import React, { useEffect, useState } from "react";

const DeboPractice = () => {
  const [input, setInput] = useState("");

  useEffect(() => {
    let timer;

    timer = setTimeout(() => {
      fetch(`https://jsonplaceholder.typicode.com/posts/${input}`);
    }, 1000);

    return () => clearInterval(timer);
  }, [input]);

  return (
    <div>
      <input type="text" onChange={(e) => setInput(e.target.value)} />
    </div>
  );
};

export default DeboPractice;
