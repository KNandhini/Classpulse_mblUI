


import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  user: null,
  mobileNumber: '',
  
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    
    login: (state, action) => {
   
      state.isAuthenticated = true;
      state.user = action.payload;
      console.log(state.user,"user");
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.mobileNumber = ''; // Clear mobile number on logout
    },
  
    
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;

