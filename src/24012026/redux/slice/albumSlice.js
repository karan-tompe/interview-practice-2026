import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getAlbums = createAsyncThunk("album/getAlbum", async () => {
  const res = await axios.get("https://jsonplaceholder.typicode.com/albums");
  return res.data;
});

const albumSlice = createSlice({
  name: "albums",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAlbums.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAlbums.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getAlbums.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default albumSlice.reducer;
