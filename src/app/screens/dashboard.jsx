import {
  AntDesign,
  FontAwesome,
  Ionicons,
  MaterialIcons,
  Feather,
  FontAwesome5,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import maleicon from "../../app/assets/maleicon.png";
import femaleicon from "../../app/assets/femaleicon.png";
import AsyncStorage from "@react-native-async-storage/async-storage";
const screenWidth = Dimensions.get("window").width;
const Dashboard = () => {
  const navigation = useNavigation();
  const removeExtraSpaces = (text) => {
    // Check if the text is defined and is a string, otherwise return an empty string
    if (typeof text !== "string") {
      return "";
    }
    // Replace multiple spaces with a single space and trim leading/trailing spaces
    return text.replace(/\s+/g, " ").trim();
  };
  const user = useSelector((state) => state.profile.profileuser?.data);
  //console.log("user", user);
  const userImage = useSelector(
    (state) => state.profile.profileattachments?.data?.[0] || null
  );

  console.log(userImage, "useriMage");
  const studentCleanedName = removeExtraSpaces(user.studentName);
  const facultyCleanedName = removeExtraSpaces(user.facultyName);

  const [roleName, setRoleName] = useState(null);
  const [profileImage, setProfileImage] = useState(null);
  const dispatch = useDispatch();
  const processAttachments = (blobData) => {
    if (blobData && blobData.length > 0) {
      // Convert blob data to a base64 image URL
      return `data:image/png;base64,${blobData}`; // Adjust the image type if necessary
    }
    return null; // Return null if no blob data
  };
  useEffect(() => {
    const getRoleName = async () => {
      const localroleName = await AsyncStorage.getItem("roleName"); // Get rolename from AsyncStorage
      setRoleName(localroleName);
    };

    getRoleName();
    if (userImage?.blobData) {
      const base64Image = processAttachments(userImage.blobData);
      setProfileImage(base64Image); // Update profile image state
    }
  }, [userImage]);
  /*const getProfileImageSource = () => {
  
    if (roleName === "Faculty") {
      // For Faculty, use profileImage or fallback to male icon
      return profileImage ? { uri: profileImage } : maleicon;
    } else if (roleName === "Student" || roleName === "Parent") {
      // For Student or Parent, show gender-specific icons
      return user?.gender === "Female" ? femaleicon : maleicon;
    }
    // Default to male icon for any other roles or missing data
    return maleicon;
  };*/

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.wrapper}>
        <StatusBar barStyle="light-content" />
        <ScrollView contentContainerStyle={styles.container}>
          <LinearGradient
            colors={["#AAB8C2", "#657786"]}
            style={styles.gradient}
          >
            <View style={styles.header}>
              <View>
                <Text style={styles.greeting}>
                  Hi,{" "}
                  {roleName === "Parent" || roleName === "Student"
                    ? studentCleanedName
                    : facultyCleanedName}
                </Text>
                <Text style={styles.detailText}>
                  {roleName === "Parent" || roleName === "Student"
                    ? `Roll No: ${user.rollNo}`
                    : `${user.role}`}
                </Text>
                <Text style={styles.detailText}>
                  {roleName === "Parent" || roleName === "Student"
                    ? `${user.departmentName}`
                    : `${user.department}`}
                </Text>
              </View>
              <Image
                source={
                  roleName === "Student" || roleName === "Parent" // Check if the role is Student or Parent
                    ? user?.gender === "Female" // Check if the user is Female
                      ? femaleicon // If Female, use female icon
                      : maleicon // If not Female (Male), use male icon
                    : profileImage // If not Student or Parent, check for a profile image
                    ? { uri: profileImage } // If profile image exists, use it
                    : user?.gender === "Female" // Check if the user is Female
                    ? femaleicon // If Female, use female icon
                    : maleicon
                }
                style={styles.profileImage}
              />
              {/* <TouchableOpacity
              onPress={handlePress}
              style={styles.notificationIcon}
            >
              <Ionicons name="notifications" size={24} color="white" />
              {notificationCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{notificationCount}</Text>
                </View>
              )}
            </TouchableOpacity> */}
            </View>
            {roleName === "Parent" || roleName === "Student" ? (
              <View style={styles.yearBadge}>
                <Text style={styles.yearText}>
                  {user.acadamicYearFrom}-{user.acadamicYearTo}
                </Text>
              </View>
            ) : (
              ""
            )}
          </LinearGradient>
          <View style={styles.backgroundcard}>
            {roleName === "Parent" && (
              <>
                <View style={styles.cardRow}>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Profile");
                    }}
                  >
                    <Feather name="user" size={24} color="#4DB6AC" />
                    <Text style={styles.cardLabel}>Profile</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Attendance");
                    }}
                  >
                    <FontAwesome name="calendar" size={24} color="#FFB85E" />
                    <Text style={styles.cardLabel}>Attendance</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.cardRow}>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Assignments");
                    }}
                  >
                    <MaterialIcons
                      name="assignment"
                      size={24}
                      color="#FFD54F"
                    />
                    <Text style={styles.cardLabel}>Assignments</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Timetable", { roleName, user });
                    }}
                  >
                    <MaterialIcons name="schedule" size={24} color="#BA68C8" />
                    <Text style={styles.cardLabel}>Timetable</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.cardRow}>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Events");
                    }}
                  >
                    <MaterialIcons name="event" size={24} color="#E57373" />
                    <Text style={styles.cardLabel}>Events</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Announcements");
                    }}
                  >
                    <AntDesign name="notification" size={24} color="#4FC3F7" />
                    <Text style={styles.cardLabel}>Announcements</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.cardRow}>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("ExamResults");
                    }}
                  >
                    <MaterialIcons
                      name="insert-chart"
                      size={24}
                      color="#4FC3F7"
                    />
                    <Text style={styles.cardLabel}>Results</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Feedbacks");
                    }}
                  >
                    <MaterialIcons name="feedback" size={24} color="#FFD54F" />
                    <Text style={styles.cardLabel}>Feedbacks</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.cardRow}>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("ContentLibrary");
                    }}
                  >
                   <FontAwesome5 name="book" size={24} color="#BA68C8" />
                    <Text style={styles.cardLabel}>Content Library</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Notifications");
                    }}
                  >
                    <FontAwesome name="bell" size={24} color="#BA68C8" />
                    <Text style={styles.cardLabel}>Notifications</Text>
                  </TouchableOpacity>
                </View>
                {/*<View style={styles.cardRow}>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Birthday");
                    }}
                  >
                    <MaterialIcons name="cake" size={24} color="#FF6347" />
                    <Text style={styles.cardLabel}>Birthday </Text>
                  </TouchableOpacity>
                 
                </View>*/}
                <View style={styles.cardRow}>
                <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("AcademicCalender");
                    }}
                  >
                    <MaterialIcons
                      name="calendar-today"
                      size={24}
                      color="#4CAF50"
                    />
                    <Text style={styles.cardLabel}>Academic Calender</Text>
                  </TouchableOpacity>
                  {/*<TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("FacultyFeedBack");
                    }}
                  >
                    <MaterialIcons name="feedback" size={24} color="#FFD54F" />
                    <Text style={styles.cardLabel}>Faculty Feedback</Text>
                  </TouchableOpacity>*/}
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("PressReport");
                    }}
                  >
                    <MaterialCommunityIcons name="newspaper" size={24} color="#BA68C8" />
                    <Text style={styles.cardLabel}>Press Report</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.cardRow}>
                  <TouchableOpacity
                    style={styles.halfCard}
                    onPress={() => {
                      navigation.navigate("AboutUs");
                    }}
                  >
                    <MaterialIcons name="info"
                      size={24}
                      color="#4FC3F7"
                    />
                    <Text style={styles.cardLabel}>About Us</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                      style={styles.halfCard}
                      onPress={() => {
                        navigation.navigate("InfoGalore");
                      }}
                    >
                      <FontAwesome name="globe"
                        size={24}
                        color="#f39c12"
                      />
                      <Text style={styles.cardLabel}>Information Galore</Text>
                    </TouchableOpacity>
                </View>
              </>
            )}

            {roleName === "Student" && (
              <>
                <View style={styles.cardRow}>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Profile");
                    }}
                  >
                    <Feather name="user" size={24} color="#4DB6AC" />
                    <Text style={styles.cardLabel}>Profile</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Attendance");
                    }}
                  >
                    <FontAwesome name="calendar" size={24} color="#FFB85E" />
                    <Text style={styles.cardLabel}>Attendance</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.cardRow}>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Assignments");
                    }}
                  >
                    <MaterialIcons
                      name="assignment"
                      size={24}
                      color="#FFD54F"
                    />
                    <Text style={styles.cardLabel}>Assignments</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Timetable", { roleName, user });
                    }}
                  >
                    <MaterialIcons name="schedule" size={24} color="#BA68C8" />
                    <Text style={styles.cardLabel}>Timetable</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.cardRow}>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Events");
                    }}
                  >
                    <MaterialIcons name="event" size={24} color="#E57373" />
                    <Text style={styles.cardLabel}>Events</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Announcements");
                    }}
                  >
                    <AntDesign name="notification" size={24} color="#4FC3F7" />
                    <Text style={styles.cardLabel}>Announcements</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.cardRow}>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("ExamResults");
                    }}
                  >
                    <MaterialIcons
                      name="insert-chart"
                      size={24}
                      color="#4FC3F7"
                    />
                    <Text style={styles.cardLabel}>Results</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Notifications");
                    }}
                  >
                   <FontAwesome name="bell" size={24} color="#BA68C8" />
                    <Text style={styles.cardLabel}>Notifications</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.cardRow}>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("ContentLibrary");
                    }}
                  >
                   <FontAwesome5 name="book" size={24} color="#BA68C8" />
                    <Text style={styles.cardLabel}>Content Library</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Birthday");
                    }}
                  >
                    <MaterialIcons name="cake" size={24} color="#FF6347" />
                    <Text style={styles.cardLabel}>Birthday</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.cardRow}>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("AcademicCalender");
                    }}
                  >
                    <MaterialIcons
                      name="calendar-today"
                      size={24}
                      color="#4CAF50"
                    />
                    <Text style={styles.cardLabel}>Academic Calender</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("FacultyFeedBack");
                    }}
                  >
                    <MaterialIcons name="feedback" size={24} color="#FFD54F" />
                    <Text style={styles.cardLabel}>Faculty FeedBack</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.cardRow}>
                  <TouchableOpacity
                    style={styles.halfCard}
                    onPress={() => {
                      navigation.navigate("PressReport");
                    }}
                  >
                   <MaterialCommunityIcons name="newspaper" size={24} color="#BA68C8" />
                    <Text style={styles.cardLabel}>Press Report</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.halfCard}
                    onPress={() => {
                      navigation.navigate("AboutUs");
                    }}
                  >
                    <MaterialIcons name="info"
                      size={24}
                      color="#4FC3F7"
                    />
                    <Text style={styles.cardLabel}>About Us</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.cardRow}>
                <TouchableOpacity
                      style={styles.halfCard}
                      onPress={() => {
                        navigation.navigate("InfoGalore");
                      }}
                    >
                     <FontAwesome name="globe"
                        size={24}
                        color="#f39c12"
                      />
                      <Text style={styles.cardLabel}>Information Galore</Text>
                    </TouchableOpacity>
                    </View>
              </>
            )}

            {roleName === "Faculty" && (
              <>
                <View style={styles.cardRow}>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Profile");
                    }}
                  >
                    <Feather name="user" size={24} color="#4DB6AC" />
                    <Text style={styles.cardLabel}>Profile</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Assignments");
                    }}
                  >
                    <MaterialIcons
                      name="assignment"
                      size={24}
                      color="#FFD54F"
                    />
                    <Text style={styles.cardLabel}>Assignments</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.cardRow}>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Events");
                    }}
                  >
                    <MaterialIcons name="event" size={24} color="#E57373" />
                    <Text style={styles.cardLabel}>Events</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Announcements");
                    }}
                  >
                    <AntDesign name="notification" size={24} color="#4FC3F7" />
                    <Text style={styles.cardLabel}>Announcements</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.cardRow}>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Feedbacks");
                    }}
                  >
                    <MaterialIcons name="feedback" size={24} color="#FFD54F" />
                    <Text style={styles.cardLabel}>Feedbacks</Text>
                  </TouchableOpacity>
                  {/*<TouchableOpacity style={styles.card}  onPress={() => {
                      navigation.navigate("ContentLibrary");
                    }}>
                  <Ionicons name="library" size={24} color="#BA68C8" />
                  <Text style={styles.cardLabel}>Content Library</Text>
                  </TouchableOpacity>*/}
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("GetAttendance");
                    }}
                  >
                    <FontAwesome name="calendar" size={24} color="#FFB85E" />
                    <Text style={styles.cardLabel}>Attendance</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.cardRow}>
                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("ContentLibrary");
                    }}
                  >
                    <FontAwesome5 name="book" size={24} color="#BA68C8" />
                    <Text style={styles.cardLabel}>Content Library</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.card}
                    onPress={() => {
                      navigation.navigate("Birthday");
                    }}
                  >
                    <MaterialIcons name="cake" size={24} color="#FF6347" />
                    <Text style={styles.cardLabel}>Birthday </Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.cardRow}>
                  {/*{user.role === "HOD" && (
                    <TouchableOpacity
                      style={styles.halfCard}
                      onPress={() => {
                        navigation.navigate("DepartmentEvent");
                      }}
                    >
                      <Ionicons
                        name="school-outline"
                        size={24}
                        color="#BA68C8"
                      />
                      <Text style={styles.cardLabel}>Department Event</Text>
                    </TouchableOpacity>
                  )}*/}
                  <TouchableOpacity
                    style={styles.halfCard}
                    onPress={() => {
                      navigation.navigate("AcademicCalender");
                    }}
                  >
                    <MaterialIcons
                      name="calendar-today"
                      size={24}
                      color="#4CAF50"
                    />
                    <Text style={styles.cardLabel}>Academic Calender</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.halfCard}
                    onPress={() => {
                      navigation.navigate("PressReport");
                    }}
                  >
                   <MaterialCommunityIcons name="newspaper" size={24} color="#BA68C8" />
                    <Text style={styles.cardLabel}>Press Report</Text>
                  </TouchableOpacity>

                  {/*{(user.role === "Principal" || user.role === "Director") && (
                    <TouchableOpacity
                      style={styles.halfCard}
                      onPress={() => {
                        navigation.navigate("Indent");
                      }}
                    >
                      <Ionicons
                        name="reader-outline"
                        size={24}
                        color="#BA68C8"
                      />
                      <Text style={styles.cardLabel}>Indent</Text>
                    </TouchableOpacity>
                  )}*/}
                </View>

                {(user.role === "Principal" || user.role === "Director") && (
                  <View style={styles.cardRow}>
                    <TouchableOpacity
                      style={styles.halfCard}
                      onPress={() => {
                        navigation.navigate("Indent");
                      }}
                    >
                      <MaterialCommunityIcons
                        name="file-document-outline"
                        size={24}
                        color="#3498db"
                      />
                      <Text style={styles.cardLabel}>Indent</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.halfCard}
                      onPress={() => {
                        navigation.navigate("Fdp");
                      }}
                    >
                       <MaterialIcons name="group"
                        size={24}
                        color="#27ae60"
                      />
                      <Text style={styles.cardLabel}>Fdp</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {(user.role === "Principal" || user.role === "Director") && (
                  <View style={styles.cardRow}>
                    <TouchableOpacity
                      style={styles.halfCard}
                      onPress={() => {
                        navigation.navigate("Odp");
                      }}
                    >
                      <MaterialIcons
                        name="emoji-events"
                        size={24}
                        color="#f39c12"
                      />
                      <Text style={styles.cardLabel}>Odp</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.halfCard}
                      onPress={() => {
                        navigation.navigate("Bpe");
                      }}
                    >
                      <FontAwesome5
                        name="chalkboard-teacher"
                        size={24}
                        color="#e74c3c"
                      />
                      <Text style={styles.cardLabel}>Bpe</Text>
                    </TouchableOpacity>
                  </View>
                )}
              
                {user.role === "HOD" && (
                  <View style={styles.cardRow}>
                    <TouchableOpacity
                      style={styles.halfCard}
                      onPress={() => {
                        navigation.navigate("DepartmentEvent");
                      }}
                    >
                    <MaterialCommunityIcons name="account-group-outline"
                        size={24}
                        color="#BA68C8"
                      />
                      <Text style={styles.cardLabel}>Department Event</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.halfCard}
                      onPress={() => {
                        navigation.navigate("AboutUs");
                      }}
                    >
                      <MaterialIcons name="info"
                        size={24}
                        color="#4FC3F7"
                      />
                      <Text style={styles.cardLabel}>About Us</Text>
                    </TouchableOpacity>
                  </View>
                )}
                {user.role === "HOD" && (
                  <View style={styles.cardRow}>
                    <TouchableOpacity
                      style={styles.halfCard}
                      onPress={() => {
                        navigation.navigate("InfoGalore");
                      }}
                    >
                      <FontAwesome name="globe"
                        size={24}
                        color="#f39c12"
                      />
                      <Text style={styles.cardLabel}>Information Galore</Text>
                    </TouchableOpacity>
                    </View>
                )}
                {user.role != "HOD" && (
                  <View style={styles.cardRow}>
                    <TouchableOpacity
                      style={styles.halfCard}
                      onPress={() => {
                        navigation.navigate("AboutUs");
                      }}
                    >
                     <MaterialIcons name="info"
                        size={24}
                        color="#4FC3F7"
                      />
                      <Text style={styles.cardLabel}>About Us</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.halfCard}
                      onPress={() => {
                        navigation.navigate("InfoGalore");
                      }}
                    >
                     <FontAwesome name="globe"
                        size={24}
                        color="#f39c12"
                      />
                      <Text style={styles.cardLabel}>Information Galore</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </>
            )}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    //backgroundColor: "white", // SafeArea background, matching header background
  },
  wrapper: {
    flex: 1,
    borderRadius: 20,
  },
  gradient: {
    padding: 20,
    paddingBottom: 40,
  },
  container: {
    flexGrow: 1,
    paddingTop: 20,
    borderRadius: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 20,
  },
  greeting: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  detailText: {
    color: "white",
    fontSize: 16,
    marginBottom: 5,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 25,
    backgroundColor: "white",
  },
  yearBadge: {
    marginTop: 10,
    alignSelf: "flex-start",
    backgroundColor: "white",
    borderRadius: 10,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  yearText: {
    color: "#5D9EFF",
    fontWeight: "bold",
  },
  backgroundcard: {
    //flex: 1,
    marginTop: -30,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 20,
    height: "100%",
    //marginHorizontal: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    //width:"100%",
  },
  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 10,
  },
  card: {
    flex: 0.5,
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    marginHorizontal: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    fontWeight: 600,
  },

  halfCard: {
    width: screenWidth / 2 - 30, // Half the screen width minus margins
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
    marginHorizontal: 10,
    marginLeft: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  cardLabel: {
    fontSize: 14,
    color: "#555",
    marginTop: 5,
  },
  notificationIcon: {
    marginLeft: "auto",
    padding: 0,
    marginTop: -40,
    //backgroundColor: "white",
    //borderRadius: 50,
  },
  badge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "red",
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 12,
  },
  /*tabContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#fff",
    paddingVertical: 10,
    position: "absolute",
    bottom: 0,
    width: "100%",
  },*/
});

export default Dashboard;
