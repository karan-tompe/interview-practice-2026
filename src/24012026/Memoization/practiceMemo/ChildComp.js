import React, { memo } from "react";

const ChildComp = memo(({ handleCallback }) => {
  console.log("child rendered");

  return (
    <div>
      <input type="text" onChange={handleCallback} />
      {/* <button onClick={handleCallback}>Click Child</button> */}
    </div>
  );
});

export default ChildComp;
