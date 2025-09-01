import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  reportList:[],
};
const reportSlice = createSlice({
    name: 'PressRep',
    initialState,
    reducers: {
     
      PressRep: (state, action) => {
        
         
        state.reportList = action.payload;
      },
      
    },
  });
  
  export const {PressRep } = reportSlice.actions;
  export default reportSlice.reducer;