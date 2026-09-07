import React, { useEffect, useState } from "react";

const SortFilter = () => {
  const [data, setData] = useState([]);
  const [input, setInput] = useState("");
  const [searched, setSearched] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    if (input.length > 0) {
      const filterData = data.filter((val, i) =>
        val.name.toLowerCase().includes(input),
      );
      setSearched(filterData);
    } else {
      setSearched(data);
    }
  }, [input, data]);

  const handleChange = (e) => {
    setInput(e.target.value);
  };
  return (
    <div>
      <input type="text" onChange={handleChange} />
      {searched.map((user, i) => {
        return (
          <ul>
            <li>{user.name}</li>
          </ul>
        );
      })}
    </div>
  );
};

export default SortFilter;
