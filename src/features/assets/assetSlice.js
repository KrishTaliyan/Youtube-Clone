import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "http://localhost:5000/assets";

// FETCH ALL ASSETS
export const fetchAssets = createAsyncThunk(
  "assets/fetchAssets",
  async () => {
    const res = await axios.get(`${API}/all`);
    return res.data;
  }
);

// UPLOAD ASSET
export const uploadAsset = createAsyncThunk(
  "assets/uploadAsset",
  async (formData) => {
    const res = await axios.post(`${API}/upload`, formData);
    return res.data.data;
  }
);

// DELETE ASSET
export const deleteAsset = createAsyncThunk(
  "assets/deleteAsset",
  async (id) => {
    await axios.delete(`${API}/${id}`);
    return id;
  }
);

const assetSlice = createSlice({
  name: "assets",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder

      // FETCH
      .addCase(fetchAssets.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAssets.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchAssets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // UPLOAD
      .addCase(uploadAsset.fulfilled, (state, action) => {
        state.list.unshift(action.payload);
      })

      // DELETE
      .addCase(deleteAsset.fulfilled, (state, action) => {
        state.list = state.list.filter(
          (asset) => asset._id !== action.payload
        );
      });
  },
});

export default assetSlice.reducer;