import React, { useEffect, useRef, useState } from "react";

const HelperPart2 = ({ optLength }) => {
  const [otp, setOtp] = useState(Array(optLength).fill(""));
  const inputRef = useRef([]);

  useEffect(() => {
    inputRef.current[0]?.focus();
  }, []);

  const handleChange = (e, i) => {
    const newOtp = [...otp];
    newOtp[i] = e.target.value;
    setOtp(newOtp);
    if (e.target.value && optLength - 1 > i) {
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
      {otp.map((item, i) => {
        return (
          <input
            key={i}
            ref={(el) => (inputRef.current[i] = el)}
            type="text"
            maxLength={1}
            value={item}
            onChange={(e) => handleChange(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            style={{
              width: "40px",
              height: "40px",
              textAlign: "center",
              fontSize: "20px",
              margin: "5px",
            }}
          />
        );
      })}
    </div>
  );
};

export default HelperPart2;
