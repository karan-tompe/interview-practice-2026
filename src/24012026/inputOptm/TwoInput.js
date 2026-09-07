// import React, { memo, useCallback, useState } from "react";
// // two input and one button when i fill input in first it should get copy in second when i click copy button, use all optimization techniques

// const Input = memo(({ value, onChange, placeholder }) => {
//   console.log("hiiii", placeholder);

//   return <input type="text" value={value} onChange={onChange} />;
// });
// const TwoInput = () => {
//   const [value, setValue] = useState("");
//   const [copy, setCopy] = useState("");

//   const handleChange = useCallback((e) => {
//     setValue(e.target.value);
//   }, []);
//   const handleClick = useCallback(() => {
//     setCopy(value);
//   }, [value]);
//   return (
//     <div style={{ display: "flex", gap: "10px" }}>
//       <Input
//         type="text"
//         value={value}
//         onChange={handleChange}
//         placeholder="Type here"
//       />
//       <Input
//         type="text"
//         value={copy}
//         onChange={() => {}}
//         placeholder="Copied value"
//       />
//       <button onClick={handleClick}>Copy</button>
//     </div>
//   );
// };

// // export default TwoInput;

//22222222222222

import React, { useState, useCallback, memo } from "react";

const Input = memo(({ value, onChange, placeholder }) => {
  console.log("Input rendered:", placeholder);
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={{ padding: "8px", marginRight: "8px" }}
    />
  );
});

const TwoInput = () => {
  const [text, setText] = useState("");
  const [copiedText, setCopiedText] = useState("");

  const handleChange = useCallback((e) => {
    setText(e.target.value);
  }, []);

  const handleCopy = useCallback(() => {
    console.log("Clicked!!");

    setCopiedText(text);
  }, [text]);

  return (
    <div>
      <Input value={text} onChange={handleChange} placeholder="Type here" />

      <Input value={copiedText} readOnly placeholder="Copied value" />

      <button onClick={handleCopy}>Copy</button>
    </div>
  );
};

export default TwoInput;

// 3333333333333 useing ref

// import React, { useRef } from "react";

// const TwoInput = () => {
//   const firstInputRef = useRef();
//   const secondInputRef = useRef();

//   const handleClick = () => {
//     secondInputRef.current.value = firstInputRef.current.value;
//   };
//   return (
//     <div>
//       <input type="text" ref={firstInputRef} placeholder="Type Here" />
//       <input type="text" ref={secondInputRef} placeholder="Copy Here" />
//       <button onClick={handleClick}>Copy</button>
//     </div>
//   );
// };

// export default TwoInput;
