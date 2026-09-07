// import React, { useEffect, useState } from "react";
// import axios from "axios";
// const hocDataComp = (HocDatagive) => {
//   return function HOC() {
//     const [data, setData] = useState([]);

//     const getData = async () => {
//       let data = await fetch(
//         "https://647b76dad2e5b6101db15447.mockapi.io/users"
//       )
//         .then((res) => {
//           return res;
//         })
//         .catch((err) => console.log(err));
//       setData(await data.json());
//     };

//     useEffect(() => {
//       getData();
//     }, []);

//     <HocDatagive data={data} />;
//   };
// };

// export default hocDataComp;
