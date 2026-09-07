import React, { useEffect } from "react";

const Functions = () => {
  let arrfun = [
    function fn(a, b) {
      return a + b;
    },
    function fn(a, b) {
      return a - b;
    },
  ];

  const main = () => {
    let result = arrfun.map((fun) => {
      return fun(5, 4);
    });
    console.log(result);
  };
  useEffect(() => {
    main();
  }, []);

  return <div>Functions</div>;
};

export default Functions;
