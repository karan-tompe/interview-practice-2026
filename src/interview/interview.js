import React, { useState } from "react";

const Interview = () => {
  const [count, setCount] = useState(0);
  const [val, setVal] = useState(0);
  const [error, setError] = useState(false);
  const incremnet = () => {
    setCount(count + 1);
  };
  const decremnet = () => {
    setCount(count - 1);
  };
  const reset = () => {
    setCount(0);
  };
  const incByVal = () => {
    console.log(typeof val);
    if (!val) {
      setError(true);
    } else {
      setError(false);
    }

    setCount(count + Number(val));
  };
  const handleChange = (e) => {
    setVal(e.target.value);
  };
  return (
    <div>
      <h1>{count}</h1>
      {error && <p>Input cant be empty</p>}
      <button onClick={incremnet}>Incremnet</button>
      <button onClick={decremnet}>Decremnet</button>
      <button onClick={reset}>Reset</button>
      <input type="number" onChange={handleChange} />
      <button onClick={incByVal}>Inc By value</button>
    </div>
  );
};

export default Interview;
