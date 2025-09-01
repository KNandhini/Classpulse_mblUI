import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  profileuser: null,
  role:null,
  profileattachments:null
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    
    profile: (state, action) => {     
     
      state.isAuthenticated = true;
      state.profileuser = action.payload;
      state.role = action.payload.role; 
    },
    profileAtttachments:(state, action) => {     
    
      state.isAuthenticated = true;
     state.profileattachments = {
    ...action.payload,
    data: action.payload.data || [], // Ensure `data` is an array
  };
      state.role = action.payload.role; 
    },
    clearProfile: (state) => {
      state.isAuthenticated = false;  // Resets authentication status
      state.profileuser = null;       // Clears the profile data
      state.role = null;              // Clears the user role
    },
  },
});

export const {profile,profileAtttachments,clearProfile } = profileSlice.actions;
export default profileSlice.reducer;

