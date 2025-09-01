import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../redux/slices/authslice';
import profileReducer from '../redux/slices/profileslice';
import eventsReducer from '../redux/slices/eventslice';
import  announcementReducer from './slices/announcementslice';
import  feedbackReducer  from './slices/feedback';
import notificationReducer from './slices/notificationslice';
import attendanceReducer from './slices/attendanceslice';
import contentReducer from './slices/contentslice';
import birthdayReducer from './slices/birthdayslice';
import departmentEventReducer from "./slices/departmentEventSlice";
import indentReducer from "./slices/indent";
import fdpReducer  from './slices/fdpslice';
import reportReducer from './slices/reportslice';
import bpeReducer  from './slices/bpeslice';
import PressRepReducer from './slices/reportslice';
import odpReducer  from './slices/odpslice';
import infoGaloreReducer from './slices/informationgalore';
const store = configureStore({
  reducer: {
    auth: authReducer,
    profile:profileReducer,
    events:eventsReducer,
    announcement:announcementReducer,
    feedback: feedbackReducer,
    notification:notificationReducer,
    attendance:attendanceReducer,
    content:contentReducer,
    birthday:birthdayReducer,
    departmentEvent:departmentEventReducer,
  indent:indentReducer,
  fdp:fdpReducer,
  report:reportReducer,
  bpe:bpeReducer,
  PressRep:PressRepReducer,
  odp:odpReducer,
  infoGalore:infoGaloreReducer
  },
});

export default store;