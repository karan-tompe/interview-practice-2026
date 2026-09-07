import React, { useEffect, useRef, useState } from "react";

const Helper3 = ({ optLength }) => {
  const [otp, setOtp] = useState(Array(optLength).fill(""));
  const inputRef = useRef([]);

  useEffect(() => {
    inputRef?.current[0]?.focus();
  }, []);

  const handlechange = (e, i) => {
    const value = e.target.value;

    const newOtp = [...otp];
    newOtp[i] = value;
    setOtp(newOtp);

    if (value && i < optLength - 1) {
      inputRef.current[i + 1].focus();
    }
  };

  const handleKeyDown = (e, i) => {
    if (e.key === "Backspace" && i > 0 && !otp[i]) {
      inputRef.current[i - 1].focus();
    }
  };

  return (
    <div>
      {otp.map((ot, i) => {
        return (
          <input
            type="text"
            maxLength={1}
            value={ot}
            ref={(el) => (inputRef.current[i] = el)}
            onChange={(e) => handlechange(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            key={i}
            style={{ width: "40px", height: "40px", margin: 10 }}
          />
        );
      })}
    </div>
  );
};

export default Helper3;
