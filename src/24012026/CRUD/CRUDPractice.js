import React, { useRef, useState } from "react";

const CRUDPractice = () => {
  const [users, setUsers] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const inputRef = useRef();
  const handleChange = (e) => {
    setInput(e.target.value);
  };
  const handleAdd = () => {
    if (editIndex != null) {
      const newUsers = users.map((user, i) => {
        return i === editIndex ? input : user;
      });
      setUsers(newUsers);
      setInput("");
      inputRef.current.focus();
      setEditIndex(null);
    } else {
      setUsers((prev) => [...prev, input]);
      setInput("");
      inputRef.current.focus();
    }
  };

  const handleDelete = (i) => {
    const filtered = users.filter((user, ind) => {
      return ind !== i;
    });
    setUsers(filtered);
  };

  const handleEdit = (i) => {
    console.log("iii", i);
    setEditIndex(i);
    setInput(users[i]);
    inputRef.current.focus();
  };
  return (
    <div>
      <input type="text" onChange={handleChange} value={input} ref={inputRef} />
      <button onClick={handleAdd}>Add</button>
      <br />
      {users.length &&
        users.map((user, i) => {
          return (
            <>
              <h3 key={i}>{user}</h3>

              <button onClick={() => handleDelete(i)}>Delete</button>
              <button onClick={() => handleEdit(i)}>Edit</button>
            </>
          );
        })}
    </div>
  );
};

export default CRUDPractice;
