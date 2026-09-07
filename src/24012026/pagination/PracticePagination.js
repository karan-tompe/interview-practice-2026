import axios from "axios";
import React, { useEffect, useState } from "react";

const PracticePagination = () => {
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => setPosts(res.data))
      .catch((err) => console.log(err));
  }, []);

  const POST_PER_PAGE = 10;
  const START_INDEX = (currentPage - 1) * POST_PER_PAGE;
  const slicedPost = posts.slice(START_INDEX, START_INDEX + POST_PER_PAGE);
  const totalPages = Math.ceil(posts.length / POST_PER_PAGE);
  // console.log(START_INDEX, START_INDEX * POST_PER_PAGE, slicedPost);

  return (
    <div>
      {slicedPost.map((post, i) => {
        return <span>{post.title}</span>;
      })}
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

export default PracticePagination;
