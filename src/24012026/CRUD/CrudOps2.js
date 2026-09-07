// import React, { useState } from "react";

// const CrudOps2 = () => {
//   const [users, setUsers] = useState([]);
//   const [val, setVal] = useState("");
//   const [editIndex, setEditIndex] = useState(null);

//   const handleChange = (e) => {
//     setVal(e.target.value);
//   };
//   const handleAdd = () => {
//     if (editIndex) {
//       const newVals = [...users];
//       newVals[editIndex] = val;
//       setUsers(newVals);
//       setVal("");
//       setEditIndex(null);
//     } else {
//       setUsers([...users, val]);
//       setVal("");
//     }
//   };
//   const handleDelete = (ind) => {
//     const newUsers = users.filter((val, i) => ind !== i);
//     setUsers(newUsers);
//   };
//   const handleUpdate = (i) => {
//     setVal(users[i]);
//     setEditIndex(i);
//   };
//   return (
//     <div>
//       <h1>CrudOps2</h1>
//       <input
//         type="text"
//         value={val}
//         onChange={handleChange}
//         style={{ width: "250px", height: "20px", textAlign: "center" }}
//       />
//       <button onClick={handleAdd}>{editIndex ? "Save" : "Add"}</button>
//       <ul>
//         {users &&
//           users.map((user, i) => {
//             return (
//               <div style={{ display: "flex", gap: 10 }}>
//                 {" "}
//                 <li key={i}>{user}</li>
//                 <button onClick={() => handleDelete(i)}>Delete</button>
//                 <button onClick={() => handleUpdate(i)}>Edit</button>
//               </div>
//             );
//           })}
//       </ul>
//     </div>
//   );
// };

// export default CrudOps2;

import React, { useRef, useState } from "react";

const CrudOps2 = () => {
  const [input, setInput] = useState("");
  const [list, setList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const inputRef = useRef();

  const handleClick = () => {
    if (!input.trim()) return;

    if (editIndex !== null) {
      setList((prev) => {
        const updated = [...prev];
        updated[editIndex] = input;
        return updated;
      });
      setEditIndex(null);
    } else {
      setList((prev) => [...prev, input]);
    }

    setInput("");
    inputRef.current.focus();
  };

  const handleDelete = (i) => {
    setList((prev) => prev.filter((_, ind) => ind !== i));
  };

  return (
    <div>
      <input
        type="text"
        value={input}
        ref={inputRef}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleClick}>
        {editIndex !== null ? "Save" : "Add"}
      </button>

      <ul>
        {list.map((val, i) => (
          <li key={i}>
            {val}
            <button onClick={() => handleDelete(i)}>Delete</button>
            <button
              onClick={() => {
                setEditIndex(i);
                setInput(val);
              }}
            >
              Update
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CrudOps2;
