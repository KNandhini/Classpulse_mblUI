//import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Calendar } from "react-native-calendars";
import { attendanceReq } from "../../../api/attendanceapi/attendance";
import dayjs from 'dayjs';

//import RNPickerSelect from 'react-native-picker-select';
const Attendance = ({ route }) => {
  const { msgType } = route.params || {};
  // const navigation = useNavigation();
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // State to hold the marked dates
  const [markedDates, setMarkedDates] = useState({});

  // Get the current month and year
  const currentDate = new Date();
  const [currentMonth, setCurrentMonth] = useState(currentDate.getMonth() + 1);
  const [currentYear, setCurrentYear] = useState(currentDate.getFullYear());

  //const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  //const [selectedYear, setSelectedYear] = useState(currentYear);

  const [presentCount, setPresentCount] = useState(0);
  const [absentCount, setAbsentCount] = useState(0);
  const [halfCount, setHalfCount] = useState(0);
  const [leaveCount, setLeaveCount] = useState(0);

  const months = Array.from({ length: 12 }, (_, i) => ({
    label: new Date(0, i).toLocaleString("default", { month: "long" }),
    value: i + 1,
  }));
  const years = Array.from({ length: currentYear - 2000 + 1 }, (_, i) => ({
    label: (2000 + i).toString(),
    value: 2000 + i,
  }));
  const fetchAttendanceData = async (month, year) => {
    setLoginErrMsg("");
    setPresentCount(0);
    setAbsentCount(0);
    setHalfCount(0);
    setLeaveCount(0);
    setLoginLoading(true);
    try {
      const response = await attendanceReq({ month, year });
      const { attendanceRecords } = response.data;

      if (!attendanceRecords || Object.keys(attendanceRecords).length === 0) {
        //throw new Error(`No attendance found`);
        setLoginErrMsg(`No attendance found`);
        setLoginLoading(false);
        return;
      }

      // Calculate attendance counts
      const { present, absent, half, leave } = calculateAttendanceCounts(
        attendanceRecords,
        month,
        year
      );

      // Update state
      setPresentCount(present);
      setAbsentCount(absent);
      setHalfCount(half);
      setLeaveCount(leave);

      // Format data for the calendar
      const formattedData = formatAttendanceData(
        attendanceRecords,
        month,
        year
      );
      setMarkedDates(formattedData);
    } catch (error) {
      // Handle API errors
      if (error.errorMsg) {
        setLoginErrMsg(error.errorMsg);
      } else if (error.message) {
        setLoginErrMsg(error.message);
      }
    } finally {
      setLoginLoading(false);
    }
  };

  const formatAttendanceData = (attendanceRecords, month, year) => {
    const formattedData = {};
    Object.keys(attendanceRecords).forEach((date) => {
      const status = attendanceRecords[date];
      let color = "gray";
      const [day, recordMonth, recordYear] = date.split("-");
      const formattedDate = `${recordYear}-${recordMonth}-${day}`;

      if (parseInt(recordMonth) === month && parseInt(recordYear) === year) {
        switch (status) {
          case "P":
            color = "#0BAC00";
            break;
          case "A":
            color = "#E92020";
            break;
          case "H":
            color = "orange";
            break;
          case "N":
            color = "#df20e9";
            break;
          default:
            color = "gray"; // For 'N' or any other status
            break;
        }
        formattedData[formattedDate] = {
          customStyles: {
            container: {
              borderWidth: 3,
              borderColor: color,
              borderRadius: 15,
              padding: 5,
              justifyContent: "center",
              alignItems: "center",
            },
            text: {
              color: "#000",
            },
          },
        };
      }
    });
    return formattedData;
  };

  const calculateAttendanceCounts = (attendanceRecords, month, year) => {
    let present = 0;
    let absent = 0;
    let half = 0;
    let leave = 0;

    Object.keys(attendanceRecords).forEach((date) => {
      const status = attendanceRecords[date];
      const [, recordMonth, recordYear] = date.split("-");

      if (parseInt(recordMonth) === month && parseInt(recordYear) === year) {
        switch (status) {
          case "P":
            present++;
            break;
          case "A":
            absent++;
            break;
          case "H":
            half++;
            break;
          case "N":
            leave++;
            break;
          default:
            break;
        }
      }
    });

    return { present, absent, half, leave };
  };

  // Handle month change event from the calendar
  const onMonthChange = (month) => {
  
    console.log(month, "month");
    const selectedMonth = month.month;
    const selectedYear = month.year;

   
    setLoginErrMsg("");
    setPresentCount(0);
    setAbsentCount(0);
    setHalfCount(0);
    setLeaveCount(0);
    

    setCurrentMonth(selectedMonth);
    setCurrentYear(selectedYear);
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    const formattedDate = dayjs(firstDay).format("YYYY-MM-DD");
    if (month.dateString <= formattedDate) {
      fetchAttendanceData(selectedMonth, selectedYear);
    }
  };
  const handleMonthChange = (value) => {
    setSelectedMonth(value);
    fetchAttendanceData(value, selectedYear);
  };

  const handleYearChange = (value) => {
    setSelectedYear(value);
    fetchAttendanceData(selectedMonth, value);
  };
  // Fetch data when the component mounts
  useEffect(() => {
    fetchAttendanceData(currentMonth, currentYear);
  }, []);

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
              {/*<View style={styles.dropdownContainer}>
                                <RNPickerSelect
                                    onValueChange={handleMonthChange}
                                    items={months}
                                    value={selectedMonth}
                                    style={pickerSelectStyles}
                                />
                                <RNPickerSelect
                                    onValueChange={handleYearChange}
                                    items={years}
                                    value={selectedYear}
                                    style={pickerSelectStyles}
                                />
                            </View>*/}
              <Calendar
                style={styles.calendar}
                current={`${currentYear}-${
                  currentMonth < 10 ? "0" : ""
                }${currentMonth}-01`}
                onMonthChange={onMonthChange}
                markedDates={markedDates}
                markingType={"custom"}
                hideExtraDays={true}
                firstDay={1}
                
                dayComponent={({ date, state }) => {
                  const dayStatus =
                    markedDates[date.dateString]?.customStyles?.container
                      ?.borderColor || "gray";
                  return (
                    <View
                      style={[styles.dayContainer, { borderColor: dayStatus }]}
                    >
                      <Text
                        style={[
                          styles.dayText,
                          {
                            color: state === "disabled" ? "#d9e1e8" : "#000000",
                          },
                        ]}
                      >
                        {date.day}
                      </Text>
                    </View>
                  );
                }}
                theme={{
                  calendarBackground: "#ffffff",
                  textSectionTitleColor: "gray",
                  todayTextColor: "#00adf5",
                  dayTextColor: "#808080",
                  textDisabledColor: "#d9e1e8",
                  arrowColor: "#7292CF",
                  monthTextColor: "#000",
                  textDayFontWeight: "300",
                  textMonthFontWeight: "bold",
                  textDayHeaderFontWeight: "300",
                  textDayFontSize: 16,
                  textMonthFontSize: 20,
                  textDayHeaderFontSize: 16,
                }}
                renderArrow={(direction) => {
                  
                  return (
                    <Text
                      style={{ fontSize: 40, color: "#7292CF", marginTop: -8 }}
                    >
                      {direction === "left" ? "‹" : "›"}
                    </Text>
                  );
                }}
              />

              <View style={styles.summaryContainer}>
                <View style={styles.summaryItemPresent}>
                  <Text style={styles.summaryNumberPresent}>
                    {presentCount}
                  </Text>
                  <Text style={styles.summaryTextPresent}>Present Days</Text>
                </View>

                <View style={styles.summaryItemHalf}>
                  <Text style={styles.summaryNumberHalf}>{halfCount}</Text>
                  <Text style={styles.summaryTextHalf}>Half Days</Text>
                </View>
              </View>
              <View style={styles.summaryContainer}>
                <View style={styles.summaryItemAbsent}>
                  <Text style={styles.summaryNumberAbsent}>{absentCount}</Text>
                  <Text style={styles.summaryTextAbsent}>
                    Absent/Leave Days
                  </Text>
                </View>
                <View style={styles.summaryItemHoliday}>
                  <Text style={styles.summaryNumberHoliday}>{leaveCount}</Text>
                  <Text style={styles.summaryTextHoliday}>No Attendance</Text>
                </View>
              </View>
            </View>
          )}
          {!!loginErrMsg ? (
            <Text style={styles.errorText}>{loginErrMsg}</Text>
          ) : null}
        </View>
      </ScrollView>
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
  summaryItemPresent: {
    alignItems: "center",
    flex: 1,
    marginHorizontal: 5,
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#0BAC00",
    elevation: 3,
  },
  summaryNumberPresent: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  summaryTextPresent: {
    fontSize: 14,
    color: "#fff",
  },

  summaryItemHoliday: {
    alignItems: "center",
    flex: 1,
    marginHorizontal: 5,
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#df20e9",
    elevation: 3,
  },
  summaryNumberHoliday: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  summaryTextHoliday: {
    fontSize: 14,
    color: "#fff",
  },
  summaryItemAbsent: {
    alignItems: "center",
    flex: 1,
    marginHorizontal: 5,
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#E92020",
    elevation: 3,
  },
  summaryNumberAbsent: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  summaryTextAbsent: {
    fontSize: 14,
    color: "#fff",
  },
  summaryItemHalf: {
    alignItems: "center",
    flex: 1,
    marginHorizontal: 5,
    padding: 10,
    borderRadius: 10,
    backgroundColor: "orange",
    elevation: 3,
  },
  summaryNumberHalf: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  summaryTextHalf: {
    fontSize: 14,
    color: "#fff",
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
  /* dropdownContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },*/
});
/*const pickerSelectStyles = StyleSheet.create({
    inputIOS: {
        width: '48%',
        padding: 12,
        borderRadius: 5,
        borderColor: '#ccc',
        borderWidth: 1,
        backgroundColor: '#fff',
        color: '#000',
        marginRight: 10
    },
    inputAndroid: {
        width: '48%',
        padding: 12,
        borderRadius: 5,
        borderColor: '#ccc',
        borderWidth: 1,
        backgroundColor: '#fff',
        color: '#000',
        marginRight: 10
    }
});*/
export default Attendance;
