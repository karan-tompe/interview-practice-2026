import React, { useEffect, useRef, useState } from "react";

const PracticeHelper = ({ optLength }) => {
  const [otp, setOtp] = useState(Array(optLength).fill(""));
  const ref = useRef([]);

  useEffect(() => {
    ref.current[0].focus();
  }, []);

  const handleChange = (e, i) => {
    const newOtp = [...otp];
    let value = e.target.value;
    newOtp[i] = value.slice(-1);
    // newOtp[i] = value;
    setOtp(newOtp);

    if (e.target.value && i < optLength - 1) {
      ref.current[i + 1].focus();
    }
  };

  const handleKeyDown = (e, i) => {
    if (!e.target.value && e.key === "Backspace" && i > 0) {
      ref.current[i - 1].focus();
    }
  };
  return (
    <div>
      {otp.map((item, i) => (
        <input
          type="text"
          maxLength={1}
          style={{ width: "40px", height: "40px" }}
          ref={(el) => (ref.current[i] = el)}
          value={item}
          onChange={(e) => handleChange(e, i)}
          onKeyDown={(e) => handleKeyDown(e, i)}
        />
      ))}
    </div>
  );
};

export default PracticeHelper;

// import React from 'react';
// import { useState } from 'react'

// function App() {
//   const [input, setInput] = useState("")
//   const [newInput, setNewInput]= useState([])

//   console.log("newInput::", newInput)
//   const handleChange=(e)=>{
//       setInput(e.target.value)
//   }

//   const handleValues=(e,i)=>{
//     const newValues=[...newInput]
//     newValues[i]= e.target.value
//     setNewInput(newValues)
//   }

//   const styles = {
//     main: {
//       padding: '20px',
//     },
//     title: {
//       color: '#5C6AC4'
//     },
//   };

//   return (
//     <div style={styles.main}>
//       <h1 style={styles.title}>Hello, World!</h1>
//       <div>
//         <input type="number" onChange={handleChange} value={input} />
//         {
//           input > 0 && Array(Number(input)).fill("").map((item,i)=>{
//             return <input type='text' key={i} onChange={(e)=>handleValues(e,i)} />
//           })
//         }
//       </div>
//     </div>
//   )
// }

// export default App

// // input - type of Number
