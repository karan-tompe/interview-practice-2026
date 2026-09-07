import React, { useEffect } from "react";
import { getAlbums } from "./slice/albumSlice";
import { useDispatch, useSelector } from "react-redux";

const AlbumThunk = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.albums);

  useEffect(() => {
    dispatch(getAlbums());
  }, [dispatch]);

  if (loading) {
    return <h1>Loading........</h1>;
  }

  return (
    <div>
      {data &&
        data.map((val, i) => {
          return <strong>{val.title}</strong>;
        })}
    </div>
  );
};

export default AlbumThunk;
