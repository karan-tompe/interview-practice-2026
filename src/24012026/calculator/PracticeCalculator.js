import React, { useState } from "react";

const PracticeCalculator = () => {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [output, setOutput] = useState(0);

  const add = () => {
    return setOutput(num1 + num2);
  };
  const sub = () => {
    return setOutput(num1 - num2);
  };
  const multiply = () => {
    return setOutput(num1 * num2);
  };
  const division = () => {
    return setOutput(num1 / num2);
  };
  return (
    <div>
      <h1>{output}</h1>
      <input type="number" onChange={(e) => setNum1(e.target.value)} />
      <input type="number" onChange={(e) => setNum2(e.target.value)} />

      <button onClick={add}>Add</button>
      <button onClick={sub}>Subtract</button>
      <button onClick={multiply}>Multiply</button>
      <button onClick={division}>Divide</button>
    </div>
  );
};

export default PracticeCalculator;
