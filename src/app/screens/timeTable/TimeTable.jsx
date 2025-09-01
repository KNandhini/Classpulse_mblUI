import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { authAxios } from "../../../api/config";
import { ApiKey } from "../../../api/endpoint";

const dayShortFormMapping = {
  Monday: "Mon",
  Tuesday: "Tue",
  Wednesday: "Wed",
  Thursday: "Thu",
  Friday: "Fri",
  Saturday: "Sat",
};

const Timetable = ({ route }) => {
  const [selectedDay, setSelectedDay] = useState("Mon");
  const [selectedTab, setSelectedTab] = useState("Timetable");
  const { department, year, semester, section, roleName, user } =
    route.params || {};
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [timetable, setTimetable] = useState([]);
  const [facultyList, setFacultyList] = useState([]);

  useEffect(() => {
    const fetchTimetable = async () => {
      
      setLoginErrMsg("");
      setLoginLoading(true);
      try {
        let body;

        if (roleName === "Parent" || roleName === "Student") {
          body = {
            departmentId: user.departmentId || 0,
            year: parseInt(user.year, 10) || 0,
            sem: user.sem || "",
            section: user.section || "",
          };
        } else {
          body = {
            departmentId: department || 0,
            year: year || 0,
            sem: semester || "",
            section: section || "",
          };
        }

        const response = await authAxios.get(`${ApiKey.getTimeTableList}`, {
          params: body,
        });

        const facultyData = response.data.faculties || [];
        const timetableData = response.data.timetableList || [];

        setTimetable(timetableData);
        setFacultyList(facultyData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoginLoading(false);
      }
    };

    fetchTimetable();
  }, [department, year, semester, section]);

  const subjectToFacultyMap = facultyList.reduce((acc, faculty) => {
    const subject = faculty.subjectShortForm;
    const facultyName = faculty.facultyDetails[0]?.facultyName || "";
    acc[subject] = facultyName;
    return acc;
  }, {});

  const timeSlots = [
    "08:45am - 09:35am",
    "09:35am - 10:25am",
    "10:35am - 11:25am",
    "11:25am - 12:15pm",
    "01:15pm - 02:05pm",
    "02:05pm - 02:55pm",
    "03:05pm - 03:55pm",
    "03:55pm - 04:45pm",
    "04.50pm - 05.20pm",
  ];

  const uniqueDays = [
    ...new Set(
      timetable.map((item) => dayShortFormMapping[item.day] || item.day)
    ),
  ];

  const selectedTimetable = timetable.find(
    (item) => dayShortFormMapping[item.day] === selectedDay
  );

  const hours = selectedTimetable
    ? Object.entries(selectedTimetable)
        .filter(([key, value]) => key.startsWith("hour") && value)
        .map(([key, value], index) => ({
          hour: value,
          period: index + 1,
          time: timeSlots[index],
          //  facultyName: subjectToFacultyMap[value] || "",
        }))
    : [];

  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.backgroundcard}>
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={styles.tab}
              onPress={() => setSelectedTab("Timetable")}
            >
              <Text
                style={
                  selectedTab === "Timetable"
                    ? styles.activeTabText
                    : styles.tabText
                }
              >
                Timetable
              </Text>
              {selectedTab === "Timetable" && <View style={styles.underline} />}
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.tab}
              onPress={() => setSelectedTab("Faculty")}
            >
              <Text
                style={
                  selectedTab === "Faculty"
                    ? styles.activeTabText
                    : styles.tabText
                }
              >
                Faculty
              </Text>
              {selectedTab === "Faculty" && <View style={styles.underline} />}
            </TouchableOpacity>
          </View>

          <View style={styles.content}>
            {loginLoading ? (
              <ActivityIndicator size="large" color="#7292CF" />
            ) : (
              <>
                {selectedTab === "Timetable" && (
                  <>
                    {hours.length > 0 ? (
                      <>
                        <View style={styles.profileInfo}>
                          <View style={styles.profileText}>
                            <Text style={styles.profileName}>
                              Department:{" "}
                              <Text style={styles.profileDetail}>
                                {roleName === "Parent" || roleName === "Student"
                                  ? user.departmentName || ""
                                  : timetable.length > 0
                                  ? timetable[0]?.departmentName || ""
                                  : ""}
                              </Text>
                            </Text>
                            <Text style={styles.profileName}>
                              Year/ Section:{" "}
                              <Text style={styles.profileDetail}>
                                {/*{roleName === "Parent" || roleName === "Student"
                                  ? `${user.year || ""} - ${user.section || ""}`
                                  : `${year || ""} - ${section || ""}`}*/}
                                {roleName === "Parent" || roleName === "Student"
                                  ? user.year || ""
                                  : timetable.length > 0
                                  ? timetable[0]?.year || ""
                                  : ""}
                              </Text>
                            </Text>
                            <Text style={styles.profileName}>
                              Semester:{" "}
                              <Text style={styles.profileDetail}>
                                {/* {roleName === "Parent" || roleName === "Student"
                                  ? user.sem || ""
                                  : semester || ""}*/}
                                {roleName === "Parent" || roleName === "Student"
                                  ? user.sem || ""
                                  : timetable.length > 0
                                  ? timetable[0]?.sem || ""
                                  : ""}
                              </Text>
                            </Text>
                          </View>
                        </View>

                        <View style={styles.dayButtons}>
                          {uniqueDays.map((day) => (
                            <TouchableOpacity
                              key={day}
                              style={[
                                styles.button,
                                day === selectedDay && styles.selectedButton,
                              ]}
                              onPress={() => setSelectedDay(day)}
                            >
                              <Text
                                style={[
                                  styles.buttonText,
                                  day === selectedDay &&
                                    styles.selectedButtonText,
                                ]}
                              >
                                {day}
                              </Text>
                            </TouchableOpacity>
                          ))}
                        </View>

                        <View>
                          {hours.map(({ hour, period, time, facultyName }) => (
                            <View key={period} style={styles.card}>
                              <Text style={styles.subject}>{hour}</Text>
                              <Text style={styles.time}>{time}</Text>
                              <View style={styles.divider} />
                              <View style={styles.footer}>
                                <Text style={styles.teacher}>
                                  {facultyName || ""}
                                </Text>
                                <Text style={styles.period}>
                                  Period {period}
                                </Text>
                              </View>
                            </View>
                          ))}
                        </View>
                      </>
                    ) : (
                      <Text style={styles.errorText}>No timetable found</Text>
                    )}
                  </>
                )}

                {selectedTab === "Faculty" && (
                  <>
                    {facultyList.length > 0 ? (
                      facultyList.map((faculty, index) => (
                        <View key={index} style={styles.card}>
                          <Text style={styles.subject}>
                            {faculty.subjectShortForm}
                          </Text>
                          <Text style={styles.time}>
                            Faculty :{" "}
                            {faculty.facultyDetails[0]?.facultyName || ""}
                          </Text>
                          {roleName === "Parent" ? (
                            <Text style={styles.time}>
                              Faculty MobileNo :{" "}
                              {faculty.facultyDetails[0]?.contactNumber || ""}
                            </Text>
                          ) : (
                            ""
                          )}
                        </View>
                      ))
                    ) : (
                      <Text style={styles.errorText}>No faculty found</Text>
                    )}
                  </>
                )}
              </>
            )}
          </View>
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

    //paddingTop: 20,
    // borderRadius:20,
    //backgroundColor: '#f2f2f2',
  },

  tabContainer: {
    flexDirection: "row", // Align children in a row
    justifyContent: "space-around", // Distribute space between tabs
    alignItems: "center",
    paddingHorizontal: 20, // Balanced padding to fit the mobile screen
    paddingVertical: 10,
  },
  tab: {
    alignItems: "center",
    justifyContent: "center", // Center the text in each tab
    paddingVertical: 10, // Adds more space inside the tab
    paddingHorizontal: 20, // Balanced horizontal padding
    // alignItems: "center", // Center the text inside the tab
    // paddingBottom: 10, // Add some padding at the bottom for the underline
    // display: "flex",
  },
  tabText: {
    color: "#888", // Text color for inactive tab
    fontSize: 16,
  },
  activeTabText: {
    color: "#000", // Text color for active tab
    fontSize: 16,
    fontWeight: "bold",
  },
  underline: {
    marginTop: 5,
    height: 2,
    width: "100%", // Make the underline as wide as the text
    backgroundColor: "#7292CF", // Underline color
  },
  backgroundcard: {
    flex: 1,
    marginTop: 40,
    backgroundColor: "white",
    //borderRadius: 10,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    height: "100%",
  },
  content: {
    padding: 10,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 10,
    borderStyle: "solid",
  },

  profileInfo: {
    marginBottom: 20,
  },
  profileText: {
    marginBottom: 10,
  },
  profileName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  profileDetail: {
    fontWeight: "normal",
  },
  dayButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  button: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    marginHorizontal: 5,
    borderRadius: 5,
    backgroundColor: "#f1f1f1",
  },
  selectedButton: {
    backgroundColor: "#7292CF",
  },
  buttonText: {
    fontSize: 16,
    color: "#000",
  },
  selectedButtonText: {
    color: "#fff",
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 5,
    elevation: 3,
    marginBottom: 10,
  },
  subject: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  time: {
    fontSize: 17,
    color: "#333",
    marginBottom: 5,
  },
  divider: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginVertical: 10,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  teacher: {
    fontSize: 14,
    color: "#666",
  },
  period: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#000",
  },
  errorText: {
    fontSize: 16,
    color: "black",
    textAlign: "center",
    marginVertical: 20,
  },
});

export default Timetable;
