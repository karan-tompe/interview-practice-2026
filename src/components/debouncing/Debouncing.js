import React, { useEffect, useState } from "react";
import axios from "axios";
const Debouncing = () => {
  const [endPoint, setEndpoint] = useState();

  const handleChange = (e) => {
    setEndpoint(e.target.value);
  };

  useEffect(() => {
    let dubounce = setTimeout(() => {
      axios
        .get(`https://647b76dad2e5b6101db15447.mockapi.io/users/${endPoint}`)
        .then((res) => console.log(res.data))
        .catch((err) => console.log(err));
    }, 2000);

    return () => {
      clearTimeout(dubounce);
    };
  }, [endPoint]);

  return (
    <div>
      <h1>Debouncing</h1>
      <input type="text" onChange={handleChange} />
    </div>
  );
};

export default Debouncing;