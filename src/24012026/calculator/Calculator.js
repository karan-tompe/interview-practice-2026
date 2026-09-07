import React, { useCallback, useState } from "react";

const Calculator = () => {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [output, setOutput] = useState(0);

  const handleNum1 = (e) => {
    setNum1(e.target.value);
  };

  const handleNum2 = (e) => {
    setNum2(e.target.value);
  };

  const handleAdd = () => {
    setOutput(Number(num1) + Number(num2));
  };
  const handleSubstract = () => {
    setOutput(num1 - num2);
  };
  const handleMultiply = () => {
    setOutput(num1 * num2);
  };
  const handleDevide = useCallback(() => {
    setOutput(num1 / num2);
  }, [num1, num2]);

  return (
    <div>
      <h1>{output}</h1>
      <input type="number" onChange={handleNum1} />
      <input type="number" onChange={handleNum2} />

      <button onClick={handleAdd}>Add</button>
      <button onClick={handleSubstract}>Subtract</button>
      <button onClick={handleMultiply}>Multiple</button>
      <button onClick={handleDevide}>Devide</button>
    </div>
  );
};

export default Calculator;
