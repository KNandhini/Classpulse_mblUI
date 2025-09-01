import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  infoGaloreList:[],
};
const infoGaloreSlice = createSlice({
    name: 'infoGalore',
    initialState,
    reducers: {
     
        infoGalore: (state, action) => {
        
         
        state.infoGaloreList = action.payload;
      },
      
    },
  });
  
  export const {infoGalore } = infoGaloreSlice.actions;
  export default infoGaloreSlice.reducer;