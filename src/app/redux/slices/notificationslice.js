// notificationSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notifications: [], 
  count: 0,
};

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
   
    Notifications: (state, action) => {
   
      state.notifications = action.payload; 
      state.count = action.payload.data.length;
    },
    clearNotifications: (state) => {
      state.count = 0; // Clear only the count
    },
  },
});

// Export actions
export const { Notifications, clearNotifications } = notificationSlice.actions;

// Export reducer
export default notificationSlice.reducer;
