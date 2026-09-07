import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAlbums } from "../redux/slice/albumSlice";

const AlbumPagination = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const dispatch = useDispatch();
  const { data } = useSelector((state) => state.albums);

  useEffect(() => {
    dispatch(getAlbums());
  }, []);

  const totalItemsPerPage = 10;
  const totalPages = Math.ceil(data.length / totalItemsPerPage);
  const startIndex = (currentPage - 1) * 10;

  const albumsToShow = data.slice(startIndex, startIndex + totalItemsPerPage);

  return (
    <div>
      <ul>
        {" "}
        {albumsToShow &&
          albumsToShow.map((val, i) => {
            return <li key={val.id}>{val.title}</li>;
          })}
      </ul>
      <button
        disabled={currentPage == 1}
        onClick={() => setCurrentPage((c) => c - 1)}
      >
        Prev
      </button>
      {Array(totalPages)
        .fill("")
        .map((_, i) => {
          return (
            <button
              style={{
                backgroundColor: currentPage == i + 1 ? "red" : "transparent",
              }}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          );
        })}
      <button
        disabled={currentPage == totalPages}
        onClick={() => setCurrentPage((c) => c + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default AlbumPagination;
