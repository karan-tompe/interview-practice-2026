import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUserData } from "./slice/postSlice";

const ReduxIndex = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const getPost = async () => {
      const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
      dispatch(getUserData(res.data));
    };
    getPost();
  }, [dispatch]);

  const posts = useSelector((state) => state.posts.data);
  return (
    <div>
      {posts.map((val, i) => (
        <span>{val.title}</span>
      ))}
    </div>
  );
};

export default ReduxIndex;
