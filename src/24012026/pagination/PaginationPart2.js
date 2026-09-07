// "https://jsonplaceholder.typicode.com/posts"

import axios from "axios";
import React, { useEffect, useState } from "react";

const PaginationPart2 = () => {
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => setPosts(res.data))
      .catch((err) => console.log(err));
  }, []);

  let postPerPage = 10;
  let startIndex = (currentPage - 1) * postPerPage;
  let totalPages = Math.ceil(posts.length / postPerPage);
  const curentPosts = posts.slice(startIndex, startIndex + postPerPage);

  return (
    <div>
      <ul>
        {posts &&
          curentPosts.map((post, i) => {
            return <li>{post.title}</li>;
          })}
      </ul>
      <button onClick={() => setCurrentPage((c) => c - 1)}>Prev</button>
      {Array(totalPages)
        .fill("")
        .map((_, i) => {
          return <button onClick={() => setCurrentPage(i + 1)}>{i + 1}</button>;
        })}
      <button onClick={() => setCurrentPage((c) => c + 1)}>Next</button>
    </div>
  );
};

export default PaginationPart2;
