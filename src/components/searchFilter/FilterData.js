import React, { useState } from "react";

const FilterData = () => {
  const [val, setVal] = useState("");
  const [user, setUser] = useState([]);

  const handleChange = (e) => {
    setVal(e.target.value);
  };
  const addUser = () => {
    setUser([...user, val]);
  };
  const deleteUser = (i) => {
    console.log("deee");
    let newUser = user.filter((val, id) => {
      return id !== i;
    });
    setUser(newUser);
  };
  return (
    <div>
      <input type="text" onChange={handleChange} />
      <button onClick={addUser}>Add</button>
      <ul>
        {user.map((val, id) => {
          return (
            <>
              <li>{val}</li>
              <button onClick={() => deleteUser(id)}>Delete</button>
            </>
          );
        })}
      </ul>
    </div>
  );
};

export default FilterData;
