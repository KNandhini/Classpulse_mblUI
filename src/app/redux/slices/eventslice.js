import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  upcomingEvents: [],
  closedEvents: [],
};

const eventsSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    setEvents: (state, action) => {
      const { type, events } = action.payload;
      if (type === 'upcoming') {
        state.upcomingEvents = events;
      } else if (type === 'pastevent') {
        state.closedEvents = events;
      }
    },
    authenticate: (state, action) => {
      state.isAuthenticated = action.payload;
    },
  },
});

export const { setEvents } = eventsSlice.actions;
export default eventsSlice.reducer;
