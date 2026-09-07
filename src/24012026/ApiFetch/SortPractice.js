import React, { useEffect, useState } from "react";

const SortPractice = () => {
  const [users, setUsers] = useState([]);
  const [input, setInput] = useState("");
  const [searched, setSearched] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((res) => setUsers(res.products))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    if (input.length > 0) {
      const filtered = users.filter((user, i) => {
        return user.title.toLowerCase().includes(input);
      });
      setSearched(filtered);
    } else {
      setSearched(users);
    }
  }, [users, input]);

  return (
    <div>
      <input type="text" onChange={(e) => setInput(e.target.value)} />

      {searched &&
        searched.map((val, i) => {
          return <li>{val.title}</li>;
        })}
    </div>
  );
};

export default SortPractice;
