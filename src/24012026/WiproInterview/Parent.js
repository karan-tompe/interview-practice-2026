import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import Child from "./Child";

export default function Parent() {
  const [users, setUsers] = useState([]);
  const [input, setInput] = useState("");
  const [filteredData, setFilteredData] = useState(users);

  const getUserData = async () => {
    const data = await axios.get("https://jsonplaceholder.typicode.com/users");
    setUsers(data?.data);
  };

  useEffect(() => {
    getUserData();
  }, []);

  useEffect(() => {
    let timer;
    console.log(input);
    console.log(users);

    timer = setTimeout(() => {
      if (input.length > 0) {
        const newUserList = users.filter((user) => {
          return user.name.toLowerCase().includes(input);
        });
        setFilteredData(newUserList);
      } else {
        setFilteredData(users);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [input]);

  const handleChange = useCallback((e) => {
    setInput(e.target.value);
  }, []);

  return (
    <div className="App">
      <Child users={filteredData} handleChange={handleChange} />
    </div>
  );
}
