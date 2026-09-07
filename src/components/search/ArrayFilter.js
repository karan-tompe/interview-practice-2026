import React, { useEffect, useState } from "react";

const ArrayFilter = () => {
  let array = ["karan", "ashok", "tompe", "patil", "don", "raj", "king"];
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState(array);
  const [searched, setSearched] = useState([]);

  const handleChange = (e) => {
    setSearchQuery(e.target.value);
  };

  useEffect(() => {
    if (searchQuery.length > 0) {
      setSearched(
        user.filter((use) => {

          return Object.values(use)
            .join("")
            .toLowerCase()
            .includes(searchQuery.toLowerCase());
        }),
      );
    } else {
      setSearched(user);
    }
  }, [searchQuery]);

  return (
    <div>
      <input type="text" onChange={handleChange} />
      {searched.map((use) => {
        return <p>{use}</p>;
      })}
    </div>
  );
};

export default ArrayFilter;
