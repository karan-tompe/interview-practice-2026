// import axios from "axios";
// import React, { useEffect, useState } from "react";

// const Pagination = () => {
//   const [posts, setPosts] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);

//   useEffect(() => {
//     axios
//       .get("https://jsonplaceholder.typicode.com/posts")
//       .then((res) => setPosts(res.data))
//       .catch((err) => console.log(err));
//   }, []);

//   const itmesPerPage = 10;
//   const pages = Math.ceil(posts.length / itmesPerPage);
//   const startIndex = (currentPage - 1) * 10;
//   const curentPosts = posts.slice(startIndex, startIndex + itmesPerPage);

//   return (
//     <div>
//       <ul>
//         {curentPosts.map((post, i) => {
//           return <li key={post.id}>{post.title}</li>;
//         })}
//       </ul>
//       <button
//         disabled={currentPage === 1}
//         onClick={() => setCurrentPage((p) => p - 1)}
//       >
//         Prev
//       </button>
//       {/* {Array.from({ length: pages }, (_, i) => (
//         <button
//           key={i}
//           onClick={() => setCurrentPage(i + 1)}
//           style={{
//             margin: "0 4px",
//             fontWeight: currentPage === i + 1 ? "bold" : "normal",
//           }}
//         >
//           {i + 1}
//         </button>
//       ))} */}

//       {Array(pages)
//         .fill("")
//         .map((_, i) => {
//           return <button onClick={() => setCurrentPage(i + 1)}>{i + 1}</button>;
//         })}
//       <button
//         disabled={currentPage === pages}
//         onClick={() => setCurrentPage((p) => p + 1)}
//       >
//         next
//       </button>
//     </div>
//   );
// };

// export default Pagination;

import axios from "axios";
import React, { useEffect, useState } from "react";

const Pagination = () => {
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const itmesPerPage = 10;
  const totalPages = Math.ceil(posts.length / itmesPerPage);
  const startIndex = (currentPage - 1) * 10;

  const curentPosts = posts.slice(startIndex, startIndex + itmesPerPage);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => setPosts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <ul>
        {curentPosts.map((post, i) => {
          return <li key={post.id}>{post.title}</li>;
        })}
      </ul>

      <button
        disabled={currentPage == 1}
        onClick={() => setCurrentPage(currentPage - 1)}
      >
        Prev
      </button>
      {Array(totalPages)
        .fill("")
        .map((_, i) => {
          return <button onClick={() => setCurrentPage(i + 1)}>{i + 1}</button>;
        })}
      <button
        disabled={currentPage == totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
