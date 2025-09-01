import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    isAuthenticated: false,
    indentData:[],
  };
export const indentSlice = createSlice({
  name: "indent",
  initialState,
  reducers: {
    
    setIndent: (state, action) => {
    
      state.indentData = action.payload;  // Update the state with the new feedback data
    },
  },
});

export const { setIndent } = indentSlice.actions;
export default indentSlice.reducer;
