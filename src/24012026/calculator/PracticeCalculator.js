import React, { useState } from "react";

const PracticeCalculator = () => {
  const [result, setResult] = useState(0);
  const [firstVal, setFirstVal] = useState(0);
  const [secondVal, setSecondVal] = useState(0);

  const handleChange = (e) => {
    setFirstVal(e.target.value);
  };

  const handleChange2 = (e) => {
    setSecondVal(e.target.value);
  };

  const handleAdd = () => {
    setResult(Number(firstVal) + Number(secondVal));
  };

  const handleSub = () => {
    setResult(Number(firstVal) - Number(secondVal));
  };
  const handleMul = () => {
    setResult(Number(firstVal) * Number(secondVal));
  };
  const handleDiv = () => {
    setResult(Number(firstVal) / Number(secondVal));
  };
  return (
    <div>
      <h1>{result}</h1>
      <input
        type="text"
        onChange={handleChange}
        style={{ width: "40px", height: "40px" }}
      />
      <input
        type="text"
        onChange={handleChange2}
        style={{ width: "40px", height: "40px" }}
      />
      <br />
      <button onClick={handleAdd}>Add</button>
      <button onClick={handleSub}>Sub</button>
      <button onClick={handleMul}>Mul</button>
      <button onClick={handleDiv}>Div</button>
    </div>
  );
};

export default PracticeCalculator;
