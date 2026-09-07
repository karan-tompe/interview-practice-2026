import React, { useState } from "react";

const LikeButton = () => {
  const [liked, setLiked] = useState(false);

  const handelClick = async () => {
    try {
      setLiked((prev) => !prev); // Optimistic UI
      //   await fetch("https://jsonplaceholder.typicode.com/post", {
      //     method: "POST",
      //   });

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/post",
        {
          method: "POST",
        },
      );

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }
    } catch (err) {
      console.log(err);
      setLiked((prev) => !prev); // Rollback if API fails
    }
  };
  return (
    <div>
      <button
        style={{
          border: "1px solid black",
        }}
        onClick={handelClick}
      >
        {liked ? "❤️" : "🤍"}
      </button>
    </div>
  );
};

export default LikeButton;
