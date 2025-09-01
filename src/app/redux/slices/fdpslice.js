import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    isAuthenticated: false,
    fdpdata:[],
  };
export const fdpSlice = createSlice({
  name: "fdp",
  initialState,
  reducers: {
    
    setFdp: (state, action) => {
     
      state.fdpdata = action.payload;  // Update the state with the new feedback data
    },
  },
});

export const { setFdp } = fdpSlice.actions;
export default fdpSlice.reducer;
