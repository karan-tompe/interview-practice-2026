import React, { useEffect, useState } from "react";
import { practiceUserThunk } from "./slice/practiceSlice";
import { useDispatch, useSelector } from "react-redux";

const ThunkPractice = () => {
  const dispatch = useDispatch();
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(practiceUserThunk());
  }, []);

  const { data, loading, error } = useSelector((state) => state.practiceSlice);
  console.log(data.data);

  let totalItemsPerPage = 10;
  let totalPages = Math.ceil(data?.data?.length / totalItemsPerPage);
  let startIndex = (currentPage - 1) * totalItemsPerPage;

  let albumtoShow =
    data && data?.data?.slice(startIndex, startIndex + totalItemsPerPage);
  console.log("albumtoShow", albumtoShow);
  if (loading) return <h1>...loading</h1>;

  return (
    <div>
      <h3>
        {albumtoShow && albumtoShow.map((val, i) => <li>{val.title}</li>)}
      </h3>
      <button onClick={() => setCurrentPage((c) => c - 1)}>Prev</button>
      <button onClick={() => setCurrentPage((c) => c + 1)}>Next</button>
    </div>
  );
};

export default ThunkPractice;
