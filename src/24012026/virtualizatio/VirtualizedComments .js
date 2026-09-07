import React, { useEffect, useState, useRef } from "react";

const ITEM_HEIGHT = 60; // height of one row
const VISIBLE_COUNT = 10; // items visible at once

const VirtualizedComments = () => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startIndex, setStartIndex] = useState(0);

  const containerRef = useRef(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/comments")
      .then((res) => res.json())
      .then((data) => {
        setComments(data);
        setLoading(false);
      });
  }, []);

  const handleScroll = () => {
    const scrollTop = containerRef.current.scrollTop;
    const newStartIndex = Math.floor(scrollTop / ITEM_HEIGHT);
    setStartIndex(newStartIndex);
  };

  const visibleItems = comments.slice(startIndex, startIndex + VISIBLE_COUNT);

  if (loading) {
    return <h2>Loading comments...</h2>;
  }

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      style={{
        height: ITEM_HEIGHT * VISIBLE_COUNT,
        overflowY: "auto",
        border: "1px solid #ccc",
      }}
    >
      <div style={{ height: comments.length * ITEM_HEIGHT }}>
        <div
          style={{
            transform: `translateY(${startIndex * ITEM_HEIGHT}px)`,
          }}
        >
          {visibleItems.map((item) => (
            <div
              key={item.id}
              style={{
                height: ITEM_HEIGHT,
                padding: "10px",
                borderBottom: "1px solid #eee",
                background: "#fafafa",
              }}
            >
              <strong>{item.email}</strong>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VirtualizedComments;
