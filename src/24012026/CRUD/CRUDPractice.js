import React, { useState } from "react";

const CRUDPractice = () => {
  const [input, setInput] = useState("");
  const [users, setUsers] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setInput(e.target.value);
  };

  const handleAdd = () => {
    if (editIndex !== null) {
      const list = users.map((user, i) => {
        return i === editIndex ? input : user;
      });
      setUsers(list);
    } else {
      setUsers([...users, input]);
      setInput("");
    }
  };

  const handleDelete = (i) => {
    const filtered = users.filter((user, ind) => {
      return i !== ind;
    });
    setUsers(filtered);
  };

  const handleEdit = (i) => {
    console.log("hiii");

    setEditIndex(i);
    setInput(users[i]);
  };

  return (
    <div>
      <h1>CRUDPractice</h1>
      <input value={input} type="text" onChange={handleChange} />
      <button onClick={handleAdd}>{editIndex ? "Update" : "Add"}</button>
      <ul>
        {users.map((user, i) => {
          return (
            <div style={{ display: "flex" }}>
              {" "}
              <li key={i}>{user}</li>
              <button onClick={() => handleDelete(i)}>Delete</button>
              <button onClick={() => handleEdit(i)}>edit</button>
            </div>
          );
        })}
      </ul>
    </div>
  );
};

export default CRUDPractice;
