import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  announcementList:[],
};
const announcementSlice = createSlice({
    name: 'announcement',
    initialState,
    reducers: {
      
        announcement: (state, action) => {
        
        state.isAuthenticated = true;
        state.announcementList = action.payload;
      },
      
    },
  });
  
  export const {announcement } = announcementSlice.actions;
  export default announcementSlice.reducer;