import React, { memo } from "react";

const SubMain = memo(({ handleCalllback }) => {
  console.log("Child Redered....");

  return (
    <div>
      <button onClick={handleCalllback}>child button</button>
    </div>
  );
});

export default SubMain;
