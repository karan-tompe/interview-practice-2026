import axios from "axios";
import React, { useEffect, useState } from "react";
import { getUser } from "./helperFunction";

const HelpHome = () => {
  const [data, setData] = useState([]);

  const getHelperData = async () => {
    let data = await getUser();
    setData(data);
  };
  useEffect(() => {
    getHelperData();
  }, []);
  return (
    <div>
      {data.map((user) => {
        console.log(user.id);
        return <p>{user.id}</p>;
      })}
    </div>
  );
};

export default HelpHome;
