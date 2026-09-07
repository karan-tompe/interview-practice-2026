import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: 0,
  //   reducers: {
  //     addCount: (state, action) => {
  //       return (state += 1);
  //     },
  //     minusCount: (state, action) => {
  //       return (state -= 1);
  //     },
  //     resetCount: (state) => {
  //       return (state = 0);
  //     },
  //   },
  reducers: {
    addCount: (state) => (state += 1),
    minusCount: (state) => (state -= 1),
    resetCount: (state) => (state = 0),
  },
});

export const { addCount, minusCount, resetCount } = counterSlice.actions;
export default counterSlice.reducer;
