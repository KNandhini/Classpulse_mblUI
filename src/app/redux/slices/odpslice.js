import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    isAuthenticated: false,
    odpdata:[],
  };
export const odpSlice = createSlice({
  name: "odp",
  initialState,
  reducers: {
    
    setOdp: (state, action) => {
     
      state.odpdata = action.payload;  // Update the state with the Odp data
    },
  },
});

export const { setOdp } = odpSlice.actions;
export default odpSlice.reducer;
