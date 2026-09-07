import axios from "axios";
import React, { useEffect, useState } from "react";

// const SearchHome = () => {
//   const [users, setUsers] = useState([]);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [searched, setSearched] = useState([]);

//   const handleChange = (e) => {
//     setSearchQuery(e.target.value);
//   };

//   // console.log(users);
//   // console.log(searched);
//   const getUsers = () => {
//     axios
//       .get("https://jsonplaceholder.typicode.com/users")
//       .then((res) => setUsers(res.data));
//   };

//   useEffect(() => {
//     // console.log("kkkk");
//     getUsers();
//   }, []);

//   useEffect(() => {
//     if (searchQuery.length > 0) {
//       let debounce = setTimeout(() => {
//         setSearched(
//           users.filter((user) => {
//             return Object.values(user)
//               .join("")
//               .toLowerCase()
//               .includes(searchQuery.toLowerCase());
//           })
//         );
//       }, 1000);

//       return () => clearTimeout(debounce);
//     } else {
//       setSearched(users);
//     }
//   }, [searchQuery]);
// //
//   return (
//     <>
//       <input type="text" onChange={handleChange} />
//       <div>
//         {searched.map((user, id) => (
//           <p key={id}>{user.name}</p>
//         ))}
//       </div>
//     </>
//   );
// };

// export default SearchHome;

// import React, { useState } from "react";

const SearchHome = () => {
  const [data, setData] = useState([]);
  const [searchQuery, setSearchQuery] = useState();
  const [searched, setSearched] = useState([]);

  const getData = () => {
    axios.get("https://jsonplaceholder.typicode.com/users").then((res) => {
      console.log("kkk", res.data);
      return setData(res.data);
    });
  };

  const handleChange = (e) => {
    setSearchQuery(e.target.value);
  };

  useEffect(() => {
    getData();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      setSearched(
        data.filter((user) => {
          return Object.values(user)
            .join("")
            .toLowerCase()
            .includes(searchQuery.toLowerCase());
        })
      );
    } else {
      console.log(data);
      setSearched(data);
    }
  }, [data, searchQuery]);

  return (
    <div>
      <input type="text" onChange={handleChange} />
      {searched.map((user) => {
        return <p>{user.name}</p>;
      })}
    </div>
  );
};

export default SearchHome;
