import React, { useState } from "react";
import { familyTree } from "./data";

const Family = ({ value }) => {
  const [isVisible, setVisible] = useState(false);
  console.log("kkkkkkkkkkk", value);
  const expand = () => {
    setVisible(!isVisible);
  };
  return (
    <div>
      <p onClick={expand} style={{ paddingLeft: "100px", border: "2px solid" }}>
        {familyTree.name}
      </p>

      {isVisible && (
        <p style={{ paddingLeft: "100px", border: "2px solid" }}>
          {familyTree?.children?.map((child) => {
            console.log(child);
            return <p>{child.name}</p>;
          })}
        </p>
      )}
    </div>
  );
};

export default Family;
