import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  attendanceData: [], // To store attendance records
 // selectedHoursStr: '', // To store selected hours as a string
 // subjectCode:'',// isLoaded: false, // To track loading state
};

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState,
  reducers: {
    
    // Action to set attendance data and selected hours
    setAttendanceData: (state, action) => {
      
      state.attendanceData = action.payload;
     // state.selectedHoursStr = action.payload.selectedHoursStr;
     // state.subjectCode = action.payload.subjectCode; // Set loading to true once data is set
    },
    // Optional action to clear attendance data
   /* clearAttendanceData: (state) => {
      state.attendanceData = [];
      state.selectedHoursStr = '';
      state.isLoaded = false; // Reset loading state
    },*/
  },
});

// Export actions
export const { setAttendanceData } = attendanceSlice.actions;

// Export reducer
export default attendanceSlice.reducer;
