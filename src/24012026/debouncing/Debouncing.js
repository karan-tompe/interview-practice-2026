import axios from "axios";
import React, { useEffect, useState } from "react";

const Debouncing = () => {
  const [text, setText] = useState("");
  const handleChange = (e) => {
    setText(e.target.value);
  };
  useEffect(() => {
    let timer;
    timer = setTimeout(() => {
      axios
        .get(`https://jsonplaceholder.typicode.com/${text}`)
        .then((res) => console.log(res.data))
        .catch((err) => console.log(err));
    }, 1000);
    return () => {
      clearTimeout(timer);
    };
  }, [text]);

  return (
    <div>
      <input type="text" onChange={handleChange} />
    </div>
  );
};

export default Debouncing;
