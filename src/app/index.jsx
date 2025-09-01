// index.jsx or App.js
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NavigationContainer, useNavigation } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import React, { useEffect } from "react";
import { Provider } from "react-redux";
import CustomHeader from "./components/CustomHeader";
import store from "./redux/store";
import { SafeAreaProvider } from 'react-native-safe-area-context';
// Import your screens
import Announcements from "./screens/announcement/announcement";
import AnnouncementDetails from "./screens/announcement/announcementdetails";
import AddAssignment from "./screens/assignment/AddAssignment";
import Assignments from "./screens/assignment/Assignment";
import Attendance from "./screens/attendance/Attendance";
import GetAttendance from "./screens/attendance/GetAttendance";
import AddAttendance from "./screens/attendance/AddAttendance";
import Login from "./screens/auth/login";
import Dashboard from "./screens/dashboard";
import EventsDetails from "./screens/events/detailsEvent";
import Events from "./screens/events/events";
import ExamResults from "./screens/examResults/examResults";
import AddFeedback from "./screens/feedback/AddFeedback";
import FeedbackDetails from "./screens/feedback/DetailsFeedback";
import Feedbacks from "./screens/feedback/Feedback";
import FeeDetails from "./screens/feeDetails/FeeDetails";
import Notifications from "./screens/notification/notification";
import Profile from "./screens/profile/profile";
import FacultyTimeTable from "./screens/timeTable/FacultyTimeTable";
import Timetable from "./screens/timeTable/TimeTable";
import ContentLibrary from "./screens/contentlibrary/contentlibrary";
import ViewContentLib from "./screens/contentlibrary/viewcontentlibrary";
import AddContent from "./screens/contentlibrary/AddContent";
import ViewAttachments from "./screens/assignment/ViewAttachments";
import Birthday from "./screens/birthdaycalendar/birthday";
import DepartmentEvent from "./screens/departmentEvents/departmentEvent";
import AddDepartmentEvent from "./screens/departmentEvents/AddDepartmentEvent";
import ViewDepartmentEvent from "./screens/departmentEvents/viewdepartmentEventAtt";
import AddAcadamicCalender from "./screens/acdamicCalender/addAcdamicCalender";
import ViewAcadamicCalender from "./screens/acdamicCalender/viewAcadamicCalender";
import IndentDetails from "./screens/indent/indentdetails";
import Indent from "./screens/indent/indent";
import { ActionSheetProvider } from "@expo/react-native-action-sheet";
import StudentFeedbackScreen from "./screens/studentFeedback/studentFeedback";
import Fdp from "./screens/fdp/fdp";
import FdpDetails from "./screens/fdp/fdpDetails";
import PressReport from "./screens/pressReport/PressReport";
import ViewPressReport from "./screens/pressReport/ViewPressReport";
import AddPressReport from "./screens/pressReport/AddReport";
import Bpe from "./screens/bpe/bpe";
import BpeDetails from "./screens/bpe/bpedetails";
import Odp from "./screens/odp/odp";
import OdpDetails from "./screens/odp/odpDetails";
import AboutUs from "./screens/aboutUs/aboutus";
import InfoGalore from "./screens/infoGalore/infoGalore";
import AddInfoGalore from "./screens/infoGalore/AddinfoGalore";
const Stack = createStackNavigator();
// const Drawer = createDrawerNavigator();

function AppStack() {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        header: (props) => <CustomHeader {...props} />, // Use custom header
      }}
    >
      <Stack.Screen
        name="Login"
        component={Login}
        options={{
          headerShown: false, // Hide header on Login screen
        }}
      />
      <Stack.Screen name="Dashboard" component={Dashboard} />
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="FacultyTimeTable" component={FacultyTimeTable} />
      <Stack.Screen name="Timetable" component={Timetable} />
      <Stack.Screen name="FeeDetails" component={FeeDetails} />
      <Stack.Screen name="ExamResults" component={ExamResults} />
      <Stack.Screen name="Attendance" component={Attendance} />
      <Stack.Screen name="Assignments" component={Assignments} />
      <Stack.Screen name="AddAssignment" component={AddAssignment} />
      <Stack.Screen name="ViewAttachments" component={ViewAttachments} />
      <Stack.Screen name="Events" component={Events} />
      <Stack.Screen name="EventsDetails" component={EventsDetails} />
      <Stack.Screen name="Announcements" component={Announcements} />
      <Stack.Screen
        name="AnnouncementDetails"
        component={AnnouncementDetails}
      />
      <Stack.Screen name="Feedbacks" component={Feedbacks} />
      <Stack.Screen name="FeedbackDetails" component={FeedbackDetails} />
      <Stack.Screen name="AddFeedback" component={AddFeedback} />
      <Stack.Screen name="Notifications" component={Notifications} />
      <Stack.Screen name="ContentLibrary" component={ContentLibrary} />
      <Stack.Screen name="ViewContentLib" component={ViewContentLib} />
      <Stack.Screen name="AddContent" component={AddContent} />
      <Stack.Screen name="GetAttendance" component={GetAttendance} />
      <Stack.Screen name="AddAttendance" component={AddAttendance} />
      <Stack.Screen name="Birthday" component={Birthday} />

      <Stack.Screen
        name="ViewDepartmentEvent"
        component={ViewDepartmentEvent}
      />
      <Stack.Screen name="DepartmentEvent" component={DepartmentEvent} />
      <Stack.Screen name="AddDepartmentEvent" component={AddDepartmentEvent} />
      <Stack.Screen
        name="AddAcademicCalender"
        component={AddAcadamicCalender}
      />

      <Stack.Screen name="AcademicCalender" component={ViewAcadamicCalender} />
      <Stack.Screen name="Indent" component={Indent} />
      <Stack.Screen name="IndentDetails" component={IndentDetails} />
      <Stack.Screen name="FacultyFeedBack" component={StudentFeedbackScreen} />
      <Stack.Screen name="Fdp" component={Fdp} />
      <Stack.Screen name="FdpDetails" component={FdpDetails} />
      <Stack.Screen name="PressReport" component={PressReport} />
      <Stack.Screen name="ViewPressReport" component={ViewPressReport} />
      <Stack.Screen name="AddPressReport" component={AddPressReport} />
      <Stack.Screen name="Bpe" component={Bpe} />
      <Stack.Screen name="BpeDetails" component={BpeDetails} />
      <Stack.Screen name="Odp" component={Odp} />
      <Stack.Screen name="OdpDetails" component={OdpDetails} />
      <Stack.Screen name="AboutUs" component={AboutUs} />
      <Stack.Screen name="InfoGalore" component={InfoGalore} />
      <Stack.Screen name="AddInfoGalore" component={AddInfoGalore} />
    </Stack.Navigator>
  );
}

// function DrawerNavigator() {
//   return (
//     <Drawer.Navigator initialRouteName="Home">
//       <Drawer.Screen name="Home" component={AppStack} options={{ headerShown: false }} />
//       {/* Add other drawer items if needed */}
//     </Drawer.Navigator>
//   );
// }

const App = () => {
  const navigationRef = useNavigation();

  useEffect(() => {
    const validateToken = async () => {
      const token = await AsyncStorage.getItem("token");
      const expiresAt = await AsyncStorage.getItem("tokenExpire");
      if (token && expiresAt) {
        const expiryDate = new Date(expiresAt);
        const now = new Date();

        if (now > expiryDate) {
          await AsyncStorage.clear();
          navigationRef.current?.reset({
            index: 0,
            routes: [{ name: "Login" }],
          });
        }
      } else {
        navigationRef.current?.reset({
          index: 0,
          routes: [{ name: "Login" }],
        });
      }
    };

    validateToken();
    const intervalId = setInterval(validateToken, 24 * 60 * 60 * 1000); // Validate every 24 hours

    return () => clearInterval(intervalId);
  }, []);

  return (
    <SafeAreaProvider>
    <Provider store={store}>
      {/* <NavigationContainer independent={true}> */}
        <ActionSheetProvider>
          <AppStack />
        </ActionSheetProvider>
      {/* </NavigationContainer> */}
    </Provider>
    </SafeAreaProvider>
  );
};

export default App;
