import React, { useEffect, useRef, useState } from "react";

const Helper = ({ optLength }) => {
  const [opt, setOtp] = useState(Array(optLength).fill(""));
  const otpRef = useRef([]);

  useEffect(() => {
    // Focus first input on load
    otpRef.current[0]?.focus();
  }, []);

  const handleChange = (e, index) => {
    let value = e.target.value;
    // Allow only numbers
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...opt];
    newOtp[index] = value;
    setOtp(newOtp);
    // Move to next input
    if (value && optLength - 1 > index) {
      otpRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && index > 0 && !opt[index]) {
      otpRef.current[index - 1].focus();
    }
  };

  return (
    <div>
      {opt.map((item, index) => {
        return (
          <input
            type="text"
            maxLength={1}
            value={item}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            ref={(el) => (otpRef.current[index] = el)}
            style={{
              width: "40px",
              height: "40px",
              margin: "10px",
              textAlign: "center",
              fontSize: "20px",
            }}
          />
        );
      })}
    </div>
  );
};

export default Helper;
