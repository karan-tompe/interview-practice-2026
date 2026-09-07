import axios from "axios";
import React, { useEffect, useState } from "react";

const ApiFetching = () => {
  // https://jsonplaceholder.typicode.com/

  const [users, setUsers] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [searched, setSearched] = useState(users);
  const [sort, setSort] = useState("a-z");

  const sorting = () => {
    setSort(sort == "a-z" ? "z-a" : "a-z");
    if (sort == "a-z") {
      const data = [...searched].sort((a, b) =>
        a.name.toLowerCase().localeCompare(b.name),
      );
      console.log("121212", data);
      setSearched(data);
    } else if (sort === "z-a") {
      const data = [...searched].sort((a, b) =>
        b.name.toLowerCase().localeCompare(a.name),
      );
      console.log("121212", data);
      setSearched(data);
    }
  };

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        console.log(res.data);
        setUsers(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    setSearched(users);

    if (searchInput.length > 0) {
      const data = users.filter((val, i) => {
        console.log("kkkkkkkk", Object.values(val));
        console.log("ssss", val);

        // we need this below as in each val we have an object and we can not apply includes on this so
        // 1. convert to arreay
        // 2. then join that array (convrted to string)
        // return Object.values(val)
        //   .join("")
        //   .toLowerCase()
        //   .includes(searchInput.toLowerCase());

        // here we are directly applying search on name
        return val.name.toLowerCase().includes(searchInput.toLowerCase());
      });
      setSearched(data);
    }
  }, [users, searchInput]);

  const handleChange = (e) => {
    setSearchInput(e.target.value);
  };

  return (
    <div>
      <input type="text" onChange={handleChange} />
      <button onClick={sorting}>Sort:{sort}</button>
      <ul>
        {searched &&
          searched.map((user, i) => {
            return <li key={user.id}>{user.name}</li>;
          })}
      </ul>
    </div>
  );
};

export default ApiFetching;
