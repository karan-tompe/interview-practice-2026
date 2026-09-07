import { configureStore } from "@reduxjs/toolkit";
import postReducer from "../slice/postSlice";
import userReducer from "../slice/userSlice";
import albumsReducer from "../slice/albumSlice";
import counterReducer from "../slice/counterSlice";
import practiceReducer from "../slice/practiceSlice";
const Store = configureStore({
  reducer: {
    posts: postReducer,
    users: userReducer,
    albums: albumsReducer,
    counter: counterReducer,
    practiceSlice: practiceReducer,
  },
});

export default Store;
