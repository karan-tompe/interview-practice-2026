import React, { Suspense, lazy } from "react";
// import User from "./User";
// import Data from "./Data";

const User = lazy(() => import("./User"));
const Data = lazy(() => import("./Data"));

// const User = lazy(() => {
//   "./User";
// });
// const Data = lazy(() => {
//   "./Data";
// });
const Home = () => {
  return (
    <div>
      <Suspense
        fallback={
          <div>
            <h1>Loading...</h1>
          </div>
        }
      >
        <Data />
        <User />
      </Suspense>
    </div>
  );
};

export default Home;
