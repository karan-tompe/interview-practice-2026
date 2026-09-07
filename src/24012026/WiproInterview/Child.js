import React, { memo } from "react";

const Child = memo(({ users, handleChange }) => {
  return (
    <div className="App">
      <h1>Users Data</h1>
      <input type="text" onChange={handleChange} />
      <ul>
        {users.map((user) => {
          return (
            <li key={user.id}>
              {" "}
              {user.name} - {user.email}
            </li>
          );
        })}
      </ul>
    </div>
  );
});

export default Child;






