// https://jsonplaceholder.typicode.com/posts/${value}

import React, { useEffect, useState } from "react";

const debounceFun = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
};

const DeboPracticeWithCustomFun = () => {
  const [value, setValue] = useState("");

  const apiFun = (val) =>
    fetch(`https://jsonplaceholder.typicode.com/posts/${val}`)
      .then((res) => res.json())
      .then((res) => console.log(res));

  useEffect(() => {
    let dbfun = debounceFun(apiFun, 5000);
    if (value) {
      dbfun(value);
    }
  }, [value]);

  return (
    <div>
      <h1>DeboPracticeWithCustomFun</h1>
      <input type="text" onChange={(e) => setValue(e.target.value)} />
    </div>
  );
};

export default DeboPracticeWithCustomFun;
