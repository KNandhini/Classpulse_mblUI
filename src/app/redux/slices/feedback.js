import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    isAuthenticated: false,
    feedbackdata:[],
  };
export const feedbackSlice = createSlice({
  name: "feedback",
  initialState,
  reducers: {
    
    setFeedback: (state, action) => {
     
      state.feedbackdata = action.payload;  // Update the state with the new feedback data
    },
  },
});

export const { setFeedback } = feedbackSlice.actions;
export default feedbackSlice.reducer;
