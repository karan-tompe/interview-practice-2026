import React, { useEffect, useRef } from "react";

const Otp = ({ length }) => {
  const arr = Array(length).fill("1");
  const inputRef = useRef();
  const handleChange = (i) => {
    inputRef.current.focus();
  };
  return (
    <div>
      {arr.map((val, i) => {
        return (
          <>
            {i === 0 ? (
              <input
                type="number"
                autoFocus
                key={i}
                style={{
                  width: "40px",
                  height: "40px",
                  margin: "10px",
                  border: "1px solid",
                }}
                onChange={(i) => handleChange(i)}
              />
            ) : (
              <input
                type="number"
                ref={inputRef}
                key={i}
                style={{
                  width: "40px",
                  height: "40px",
                  margin: "10px",
                  border: "1px solid",
                }}
              />
            )}
          </>
        );
      })}
    </div>
  );
};

export default Otp;
