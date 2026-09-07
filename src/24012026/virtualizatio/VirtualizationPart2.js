import React, { useEffect, useRef, useState } from "react";

const VISIBLE_COUNT = 10;
const ITEM_HEIGHT = 60;

const VirtualizationPart2 = () => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startIndex, setStartIndex] = useState(0);

  const scrollRef = useRef(null);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/comments")
      .then((res) => res.json())
      .then((data) => {
        setComments(data);
        setLoading(false);
      });
  }, []);

  const handleScroll = () => {
    const scrollTop = scrollRef.current.scrollTop;
    console.log(scrollTop);

    const newStartIndex = Math.floor(scrollTop / ITEM_HEIGHT);
    setStartIndex(newStartIndex);
  };

  const visibleItems = comments.slice(startIndex, startIndex + VISIBLE_COUNT);
  return (
    <div
      style={{
        height: VISIBLE_COUNT * ITEM_HEIGHT,
        overflowY: "auto",
        border: "1px solid #ccc",
      }}
      ref={scrollRef}
      onScroll={handleScroll}
    >
      <div style={{ height: comments.length * ITEM_HEIGHT }}>
        <div style={{ transform: `translateY(${startIndex * ITEM_HEIGHT}px)` }}>
          {visibleItems.map((item, i) => {
            return (
              <div style={{ height: ITEM_HEIGHT }}>
                <h3>{item.email}</h3>
                {item.body}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default VirtualizationPart2;
