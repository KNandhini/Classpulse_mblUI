import React, { useEffect, useState,useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import {
  ActivityIndicator,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { FAB } from "react-native-paper";
import { Calendar } from "react-native-calendars";
import dayjs from 'dayjs'; 
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import AsyncStorage from "@react-native-async-storage/async-storage";
import {getAcademiccalenderReq} from "../../../api/acdamicapi/acdemicCalender";
import { useDispatch, useSelector } from "react-redux";
const AcdamicCalender = () => {
     const navigation = useNavigation();
  const [roleName, setRoleName] = useState("");
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const currentDate = new Date();
  const [currentMonth, setCurrentMonth] = useState(currentDate.getMonth() + 1);
  const [currentYear, setCurrentYear] = useState(currentDate.getFullYear());
  const [markedDates, setMarkedDates] = useState({});
  const user = useSelector((state) => state.profile.profileuser.data);
  const role = useSelector((state) => state.auth.user.data.userRole);
    console.log(role,"role");
    const [AcademiccalederData, setAcademiccalederData] = useState([]);
   // const { width } = Dimensions.get("window");
  const onMonthChange = (month) => {
    console.log(month, "month");
    const selectedMonth = month.month;
    const selectedYear = month.year;
    
    setLoginErrMsg("");

    setCurrentMonth(selectedMonth);
    setCurrentYear(selectedYear);
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    const formattedDate = dayjs(firstDay).format("YYYY-MM-DD");
    if (month.dateString <= formattedDate) {
      //fetchAttendanceData(selectedMonth, selectedYear);
    }
  };
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [startDate, setStartDate] = useState("");
  useFocusEffect(
      useCallback(() => {
        fetchAcademiccalender();
      }, [])
    );
 /* const handleDayPress = (date) => {
    const activity = AcademiccalederData.find((item) => {
      const startDate = new Date(item.startDate).toISOString().split("T")[0];
      const endDate = item.endDate
        ? new Date(item.endDate).toISOString().split("T")[0]
        : startDate; // Use startDate if endDate is null
      return date.dateString >= startDate && date.dateString <= endDate;
    });

    if (activity) {
        setSelectedActivity(activity.academicActivities);
        const formattedStartDate = new Date(activity.startDate).toISOString().split("T")[0];
        const formattedEndDate = activity.endDate
          ? new Date(activity.endDate).toISOString().split("T")[0]
          : formattedStartDate;
    
          setSelectedDate(date.dateString); // Set the start date
          setStartDate(formattedStartDate); // The activity start date
        setEndDate(formattedEndDate); // Set the end date
        setTooltipVisible(true);
    } else {
      setSelectedActivity("");
      setTooltipVisible(false);
    }
  };*/
  /*useEffect(() => {
    const getRoleName = async () => {
      const storedRoleName = await AsyncStorage.getItem("roleName");
      setRoleName(storedRoleName);
    };

    getRoleName();
  }, []);*/
  const handleAddAcadamic = () => {
    
    navigation.navigate("AddAcademicCalender");
    
  };
  useEffect(() => {
    fetchAcademiccalender();
  }, []);
  const fetchAcademiccalender = async () => {
    setLoginErrMsg("");
    setLoginLoading(true);
    try {
     
        let res;
        if (role === "Faculty") {
            // Call the API with fixed parameters for faculty
            res = await getAcademiccalenderReq(role, 1, "Odd");
          } else if (role === "Student" || role === "Parent") {
            // Call the API with dynamic parameters for Student/Parent
            res = await getAcademiccalenderReq(role, parseInt(user?.year), user?.sem);
          } else {
            setLoginErrMsg("Invalid role");
            setLoginLoading(false);
            return;
          }

      setAcademiccalederData(res.data);
      markActivityDates(res.data);
      if (res.data.length <= 0) {
        setLoginErrMsg("No academic calender found");
      }
    } catch (error) {
      setLoginErrMsg(error.message);
    } finally {
      setLoginLoading(false);
    }
  };
dayjs.extend(isSameOrBefore);
  /*const markActivityDates = (data) => {
    const newMarkedDates = {};
    data.forEach((item) => {
      const startDate = dayjs(item.startDate).format("YYYY-MM-DD");
      const endDate = item.endDate ? dayjs(item.endDate).format("YYYY-MM-DD") : startDate;
      let current = dayjs(startDate);
      const last = dayjs(endDate);

      while (current.isSameOrBefore(last)) {
        newMarkedDates[current.format("YYYY-MM-DD")] = {
          customStyles: {
            container: { backgroundColor: "green", borderRadius: 20 },
            text: { color: "white" },
          },
        };
        current.add(1, "days");
      }
    });
    setMarkedDates(newMarkedDates);
  };

  const handleDayLongPress = (date) => {
    const activity = AcademiccalederData.find((item) => {
      const startDate = dayjs(item.startDate).format("YYYY-MM-DD");
      const endDate = item.endDate ? dayjs(item.endDate).format("YYYY-MM-DD") : startDate;
      return date.dateString >= startDate && date.dateString <= endDate;
    });
  
    if (activity) {
      setSelectedActivity(activity.academicActivities);
      setSelectedDate(date.dateString);
      setTooltipVisible(true);
    } else {
      setTooltipVisible(false);
    }
  };*/
  const markActivityDates = (data) => {
    
  const newMarkedDates = {};
  data.forEach((item) => {
    const startDate = dayjs(item.startDate).format("YYYY-MM-DD");
    const endDate = item.endDate ? dayjs(item.endDate).format("YYYY-MM-DD") : startDate;
    let current = dayjs(startDate);
    const last = dayjs(endDate);

    while (current.isSameOrBefore(last)) {
      newMarkedDates[current.format("YYYY-MM-DD")] = {
        customStyles: {
          container: { backgroundColor: "green", borderRadius: 20 },
          text: { color: "white" },
        },
      };
      current = current.add(1, "day"); // Reassign!
    }
  });
  setMarkedDates(newMarkedDates);
};

const handleDayLongPress = (date) => {
  const activity = AcademiccalederData.find((item) => {
    const startDate = dayjs(item.startDate).format("YYYY-MM-DD");
    const endDate = item.endDate ? dayjs(item.endDate).format("YYYY-MM-DD") : startDate;
    return date.dateString >= startDate && date.dateString <= endDate;
  });

  if (activity) {
    setSelectedActivity(activity.academicActivities);
    setSelectedDate(date.dateString);
    setTooltipVisible(true);
  } else {
    setTooltipVisible(false);
  }
};

  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
  <View style={styles.backgroundcard}>
    {loginLoading ? (
      <ActivityIndicator
        size="large"
        color="#7292CF"
        style={styles.loadingIndicator}
      />
    ) : (
      <View>
        <Calendar
          style={styles.calendar}
          onDayPress={handleDayLongPress}
          markedDates={markedDates}
          markingType="custom"
          hideExtraDays={true}
          theme={{
            calendarBackground: "#ffffff",
            textSectionTitleColor: "gray",
            todayTextColor: "#00adf5",
            dayTextColor: "#000000",
            arrowColor: "#7292CF",
            monthTextColor: "#000",
            textDayFontSize: 16,
            textMonthFontSize: 20,
          }}
        />
        {tooltipVisible && (
          <View style={styles.tooltipContainer}>
            <Text style={styles.tooltipText}>
              {selectedActivity}
            </Text>
            <TouchableOpacity
              onPress={() => setTooltipVisible(false)}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    )}
    {!!loginErrMsg && <Text style={styles.errorText}>{loginErrMsg}</Text>}
  </View>
</ScrollView>
      {role === "Faculty" && (
        <TouchableOpacity>
          <FAB
            style={styles.fab}
            //small={false}
            icon="plus"
            color="white"
            onPress={handleAddAcadamic}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },

  container: {
    flexGrow: 1,

    //padding: 20,
  },

  backgroundcard: {
    flex: 1,
    marginTop: 30,
    backgroundColor: "white",
    //borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    height: "100%",
  },
  calendar: {
    marginBottom: 20,
  },
  summaryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 20,
  },
  fab: {
    position: "absolute",
    margin: 20,
    right: 0,
    bottom: 45,
    // marginTop:-60,
    backgroundColor: "#7292CF",
    color: "white",
  },
  errorText: {
    color: "black",
    marginTop: 20,
    textAlign: "center",
    fontSize: 18,
  },
  dayContainer: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
    borderWidth: 3,
    marginBottom: 5,
  },
  dayText: {
    fontSize: 16,
  },
  loadingIndicator: {
    position: "absolute",
    alignSelf: "center",
    zIndex: 1, // Ensure the loading indicator is on top
    top: 140, // Position indicator above the calendar
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  /*tooltipContainer: {

    width: 300,
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
  },
  tooltipText: {
    fontSize: 16,
    color: "black",
    marginBottom: 20,
    textAlign: "center",
  },
  closeButton: {
    backgroundColor: "#00adf5",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  closeButtonText: {
    color: "white",
    fontSize: 16,
  },*/
  tooltipContainer: {
    marginTop: 10,
    padding: 15,
    backgroundColor: "rgba(255, 255, 255, 0.9)", // Semi-transparent white
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 20,
    //width: width - 40, // Adjust to fit within screen width
    elevation: 5, // Shadow for Android
    shadowColor: "#000", // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  tooltipText: {
    fontSize: 16,
    color: "#000",
    textAlign: "center",
    marginBottom: 10,
  },
  closeButton: {
    backgroundColor: "#00adf5",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  closeButtonText: {
    color: "white",
    fontSize: 16,
  },
});
export default AcdamicCalender;
