import React, { useEffect, useState } from "react";

const ListRender = () => {
  const colors = [
    "Red",
    "Blue",
    "Green",
    "Yellow",
    "Orange",
    "Purple",
    "Pink",
    "Black",
    "White",
    "Brown",
    "Gray",
    "Violet",
    "Indigo",
    "Cyan",
    "Magenta",
    "Maroon",
    "Navy",
    "Teal",
    "Olive",
    "Gold",
  ];

  const [color, setColor] = useState(colors);
  const [newColo, setNewColo] = useState([]);
  const [searched, setSearched] = useState("");

  const handleChange = (e) => {
    console.log(e.target.value);
    setSearched(e.target.value);
  };

  useEffect(() => {
    console.log("first");
    let timer = setTimeout(() => {
      if (searched.length > 0) {
        console.log("second");
        setNewColo(
          color.filter((val) =>
            val.toLowerCase().includes(searched.toLowerCase())
          )
        );
      } else {
        console.log("third");
        setNewColo(color);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [searched]);

  return (
    <div>
      <input type="text" onChange={handleChange} />
      <ul>
        {newColo.map((color) => (
          <li style={{ listStyle: "none" }}>{color}</li>
        ))}
      </ul>
    </div>
  );
};

export default ListRender;
