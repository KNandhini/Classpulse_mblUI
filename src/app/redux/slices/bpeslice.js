import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    isAuthenticated: false,
    bpedata:[],
  };
export const bpeSlice = createSlice({
  name: "bpe",
  initialState,
  reducers: {
    
    setBpe: (state, action) => {
     
      state.bpedata = action.payload;  // Update the state with the Bpe data
    },
  },
});

export const { setBpe } = bpeSlice.actions;
export default bpeSlice.reducer;
