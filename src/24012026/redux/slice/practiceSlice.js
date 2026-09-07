import { createAsyncThunk, createSlice, isRejectedWithValue } from "@reduxjs/toolkit";
import axios from "axios";

export const practiceUserThunk = createAsyncThunk("practice/user", async () => {
  const data = await axios.get("https://jsonplaceholder.typicode.com/albums");
  return data;
});

const practiceSlice = createSlice({
  name: "practiceSlice",
  initialState: {
    loading: false,
    data: [],
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(practiceUserThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(practiceUserThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(practiceUserThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default practiceSlice.reducer;
