import React, { useEffect, useState } from "react";
import axios from "axios";
// https://jsonplaceholder.typicode.com/posts
const Interview = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => setPosts(res.data))
      .catch((err) => console.log(err));
  }, []);
  return (
    <div>
      {
        <ui>
          {posts.map((post, index) => {
            return (
              <>
                <li key={post.id}>{post.title}</li>
              </>
            );
          })}
        </ui>
      }
    </div>
  );
};

export default Interview;
