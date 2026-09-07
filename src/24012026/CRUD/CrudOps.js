import React, { useState } from "react";
// validations part remaining

const CrudOps = () => {
  const [todo, setTodo] = useState([]);
  const [val, setVal] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setVal(e.target.value);
  };

  const handleAdd = () => {
    if (editIndex) {
      let newTodo = todo.map((item, i) => {
        return i === editIndex ? val : item;
      });
      setTodo(newTodo);
      setVal("");
      setEditIndex(null);
    } else {
      setTodo([...todo, val]);
      setVal("");
    }
  };

  const handleDelete = (index) => {
    console.log(index);

    const newTodo = todo.filter((val, i, arr) => {
      return i !== index;
    });
    setTodo(newTodo);
  };

  const handleUpdate = (i) => {
    setVal(todo[i]);
    setEditIndex(i);
  };
  return (
    <div>
      <input type="text" onChange={handleChange} value={val} />
      <button onClick={handleAdd}>{editIndex ? "SAVE" : "ADD"}</button>
      <ul>
        {todo &&
          todo.map((val, i) => {
            return (
              <div style={{ display: "flex", gap: "10px" }}>
                <li key={val + i}>{val}</li>
                <button onClick={() => handleDelete(i)}>Delete</button>
                <button onClick={() => handleUpdate(i)}>Update</button>
              </div>
            );
          })}
      </ul>
    </div>
  );
};

export default CrudOps;
