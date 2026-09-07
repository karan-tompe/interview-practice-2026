import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "./slice/userSlice";

const UserThunkRedux = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  const { data, error, loading } = useSelector((state) => state.users);

  if (error) console.log("kkkkkkkkk", error);
  return (
    <div>
      {data.map((val, i) => {
        return <span>{val.name}</span>;
      })}
    </div>
  );
};

export default UserThunkRedux;
