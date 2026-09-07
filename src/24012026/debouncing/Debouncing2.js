import axios from "axios";
import React, { useEffect, useState } from "react";

const Debouncing2 = () => {
  // https://jsonplaceholder.typicode.com/${text}
  const [text, setText] = useState("");

  useEffect(() => {
    let timer;
    timer = setTimeout(() => {
      axios.get(`https://jsonplaceholder.typicode.com/${text}`);
    }, 1000);

    return () => clearTimeout(timer);
  }, [text]);
  return (
    <div>
      <h1>Debouncing Part 2</h1>
      <input type="text" onChange={(e) => setText(e.target.value)} />
    </div>
  );
};

export default Debouncing2;
