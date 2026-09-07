import axios from "axios";
import React, { useEffect, useState } from "react";

const ApiCalling = () => {
  const [user, setUser] = useState([]);
  //   const callApi = async () => {
  //     const data = await axios.get(
  //       "https://jsonplaceholder.typicode.com/todos/1"
  //     );
  //     // setUser(data);
  //     console.log("data:::::::::", data.data);
  //   };

  const callApi = () => {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
      .then((res) => res.json())
      .then((data) => console.log(data))
      .catch((err) => console.log(err));
  };
  useEffect(() => {
    callApi();
  }, []);
  return <div>{user}</div>;
};

export default ApiCalling;
