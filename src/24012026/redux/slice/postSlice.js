import { createSlice } from "@reduxjs/toolkit";

const postSlice = createSlice({
  name: "posts",
  initialState: {
    data: [],
  },
  reducers: {
    getUserData: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { getUserData } = postSlice.actions;
export default postSlice.reducer;
