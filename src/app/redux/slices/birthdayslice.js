import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  upcomingEvents: [],
  closedEvents: [],
};

const birthdaySlice = createSlice({
  name: 'birthday',
  initialState,
  reducers: {
    setEvents: (state, action) => {
      
      const { type, birthday } = action.payload;
      state.studentEvents = birthday.filter(birthday => birthday.role === "Student");

      
      state.facultyEvents = birthday.filter(birthday => birthday.role === "Faculty");
    },
    authenticate: (state, action) => {
      state.isAuthenticated = action.payload;
    },
  },
});

export const { setEvents } = birthdaySlice.actions;
export default birthdaySlice.reducer;
