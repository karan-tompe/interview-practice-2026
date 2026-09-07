import React, { useEffect, useState } from "react";

const Comments = () => {
  const [posts, setPosts] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [input, setInput] = useState("");

  const getPostsFun = async () => {
    try {
      await fetch("https://dummyjson.com/posts/1/comments?limit=3")
        .then((res) => res.json())
        .then((res) => setPosts(res.comments));
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getPostsFun();
  }, []);

  const handleEdit = (ind) => {
    setEditIndex(ind);
    console.log("ind", ind, posts[ind].body);

    setInput(posts[ind].body);
  };

  const handlePost = () => {
    const postUpdate = [...posts];
    postUpdate[editIndex].body = input;

    setPosts(postUpdate);
    setEditIndex(null);
  };

  return (
    <div>
      {editIndex && (
        <>
          <input
            value={input}
            type="text"
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={() => handlePost(editIndex)}>Save</button>
          <button onClick={() => setEditIndex(null)}>Cancle</button>
        </>
      )}
      {posts.map((post, i) => {
        return (
          <div key={post.id}>
            <p>{post.body}</p>
            <button onClick={() => handleEdit(i)}>Edit</button>
          </div>
        );
      })}
    </div>
  );
};

export default Comments;
