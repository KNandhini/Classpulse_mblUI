import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  departmentwiseeventList:[],
};
const departmentEventSlice = createSlice({
    name: 'departmentEvent',
    initialState,
    reducers: {
   
        departmentEvent: (state, action) => {
           
         
        state.departmentwiseeventList = action.payload;
      },
      
    },
  });
  
  export const {departmentEvent } = departmentEventSlice.actions;
  export default departmentEventSlice.reducer;