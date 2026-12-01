import React from "react";
import { useState } from "react";
import { useEffect } from "react";

const SortPractice = () => {
  const [products, setProducts] = useState([]);
  const [input, setInput] = useState("");
  const [filteUser, setFilterUser] = useState([]);

  const handleChange = (e) => {
    setInput(e.target.value);
  };

  useEffect(() => {
    if (input.length) {
      const filterVal = products.filter((product, i) => {
        return product.name.toLowerCase().includes(input.toLowerCase());
      });
      setFilterUser(filterVal);
    } else {
      setFilterUser(products);
    }
  }, [input, products]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((res) => {
        setProducts(res);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <div>
        <input type="text" onChange={handleChange} />
      </div>
      {filteUser &&
        filteUser.map((product, i) => {
          return (
            <ul key={product.id}>
              <li key={product.id}>{product.name}</li>
            </ul>
          );
        })}
    </div>
  );
};

export default SortPractice;
