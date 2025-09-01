// components/CustomHeader.js
import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TouchableWithoutFeedback,
  ScrollView
} from "react-native";
import { clearNotifications } from "../redux/slices/notificationslice";
import { useSelector, useDispatch } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { Menu, Divider, Provider } from "react-native-paper";
//import Icon from "react-native-vector-icons/MaterialIcons";
import {
  Ionicons,
  AntDesign,
  FontAwesome,
  MaterialIcons,
  FontAwesome5,
  MaterialCommunityIcons
} from "@expo/vector-icons";

export default function CustomHeader({
  navigation,
  route,
  options,
  back,
  title,
}) {
  const [menuVisible, setMenuVisible] = useState(false);
  const dispatch = useDispatch();
  const [roleName, setRoleName] = useState(null);
  const menuRef = useRef(null);
  const openMenu = () => setMenuVisible(true);
  const closeMenu = () => setMenuVisible(false);
  const notificationCount = useSelector((state) => state.notification.count);
  const [isPressed, setIsPressed] = useState(false);
  const handlePress = () => {
    dispatch(clearNotifications()); // Clear count on press
    navigation.navigate("Notifications");
  };
  const user = useSelector((state) => state.profile.profileuser?.data);
  const handleLogout = async () => {
    await AsyncStorage.clear(); // Clear any stored data
    navigation.reset({
      index: 0,
      routes: [{ name: "Login" }],
    });
    closeMenu();
  };

  useEffect(() => {
    const getRoleName = async () => {
      const localroleName = await AsyncStorage.getItem("roleName"); // Get roleName from AsyncStorage
      setRoleName(localroleName);
    };

    getRoleName();
  }, []);

  const displayTitle = (options.title || route.name || "TPT Pulse").replace(
    /([a-z])([A-Z])/g,
    "$1 $2"
  );

  return (
    <Provider>
      <TouchableWithoutFeedback
        onPress={() => {
          if (menuVisible) closeMenu();
        }}
      >
        <View style={styles.header}>
          {back && displayTitle !== "Dashboard" ? (
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <MaterialIcons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
          ) : null}

          {/*<Text style={styles.headerTitle}>{(displayTitle==="Get Attendance")||(displayTitle==="Add Attendance")? "Attendance":displayTitle}</Text>*/}
          <Text style={styles.headerTitle}>
            {displayTitle === "Get Attendance" ||
            displayTitle === "Add Attendance"
              ? "Attendance"
              : displayTitle === "View Attachments" ||
                displayTitle === "View Content Lib"
              ? "Attachment"
              : displayTitle}
          </Text>
          {/* Notification Icon */}
          <View style={styles.iconContainer}>
            <TouchableOpacity
              onPress={handlePress}
              style={styles.notificationIcon}
            >
              <Ionicons name="notifications" size={24} color="white" />
              {notificationCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{notificationCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          {/* Menu */}
          <View ref={menuRef}>
            <Menu
              visible={menuVisible}
              onDismiss={closeMenu}
              anchor={
                <TouchableOpacity onPress={openMenu}>
                  <MaterialIcons name="menu" size={24} color="white" />
                </TouchableOpacity>
              }
              contentStyle={styles.menuContent}
            >
              {/*<TouchableWithoutFeedback
                onPressIn={() => setIsPressed(true)} // Set state when pressed
                onPressOut={() => {
                  setIsPressed(false); // Reset state after pressing
                  closeMenu();
                  navigation.navigate("Dashboard");
                }}*/}
                <ScrollView  style={[styles.scrollContainer,]}>
              <TouchableWithoutFeedback
                onPress={() => {
                  closeMenu();
                  navigation.navigate("Dashboard");
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <MaterialIcons
                    name="home"
                    size={24}
                    color={isPressed ? "#7292CF" : "gray"} // Change icon color based on press state
                  />
                  <Menu.Item
                    title="Home"
                    titleStyle={
                      styles.menuItemTitle
                      // ...styles.menuItemTitle,
                      // color: isPressed ? "#7292CF" : "gray", // Change title color based on press state
                    }
                  />
                  <Divider style={styles.divider} />
                </View>
              </TouchableWithoutFeedback>

              <TouchableWithoutFeedback
                onPress={() => {
                  closeMenu();
                  navigation.navigate("Profile");
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <MaterialIcons name="person" size={24} color="gray" />
                  <Menu.Item
                    title="My Profile"
                    titleStyle={styles.menuItemTitle}
                  />
                  <Divider style={styles.divider} />
                </View>
              </TouchableWithoutFeedback>

              {roleName == "Faculty" ? null : (
                <TouchableWithoutFeedback
                  onPress={() => {
                    closeMenu();
                    navigation.navigate("Attendance");
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <FontAwesome name="calendar" size={24} color="gray" />
                    <Menu.Item
                      title="Attendance"
                      titleStyle={styles.menuItemTitle}
                    />
                    <Divider style={styles.divider} />
                  </View>
                </TouchableWithoutFeedback>
              )}
    {user.role === "Principal" || user.role === "Director" ? null : (
              <TouchableWithoutFeedback
                onPress={() => {
                  closeMenu();
                  navigation.navigate("Assignments");
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <MaterialIcons name="assignment" size={24} color="gray" />
                  <Menu.Item
                    title="Assignments"
                    titleStyle={styles.menuItemTitle}
                  />
                  <Divider style={styles.divider} />
                </View>
              </TouchableWithoutFeedback>
    )}
              {roleName == "Faculty" ? null : (
                <TouchableWithoutFeedback
                  onPress={() => {
                    closeMenu();
                    navigation.navigate("Timetable");
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <MaterialIcons name="schedule" size={24} color="gray" />
                    <Menu.Item
                      title="Timetable"
                      titleStyle={styles.menuItemTitle}
                    />
                    <Divider style={styles.divider} />
                  </View>
                </TouchableWithoutFeedback>
              )}

             {/* <TouchableWithoutFeedback
                onPress={() => {
                  closeMenu();
                  navigation.navigate("Events");
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Icon name="event" size={24} color="gray" />
                  <Menu.Item title="Events" titleStyle={styles.menuItemTitle} />
                  <Divider style={styles.divider} />
                </View>
              </TouchableWithoutFeedback>

              <TouchableWithoutFeedback
                onPress={() => {
                  closeMenu();
                  navigation.navigate("Announcements");
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <AntDesign name="notification" size={24} color="gray" />
                  <Menu.Item
                    title="Announcements"
                    titleStyle={styles.menuItemTitle}
                  />
                  <Divider style={styles.divider} />
                </View>
              </TouchableWithoutFeedback>
              */}

              {roleName == "Faculty" ? null : (
                <TouchableWithoutFeedback
                  onPress={() => {
                    closeMenu();
                    navigation.navigate("ExamResults");
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <MaterialIcons name="assessment" size={24} color="gray" />
                    <Menu.Item
                      title="Results"
                      titleStyle={styles.menuItemTitle}
                    />
                    <Divider style={styles.divider} />
                  </View>
                </TouchableWithoutFeedback>
              )}

{roleName === "Student" || user.role === "Principal" || user.role === "Director" ? null : (
                <TouchableWithoutFeedback
                  onPress={() => {
                    closeMenu();
                    navigation.navigate("Feedbacks");
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <MaterialIcons name="feedback" size={24} color="gray" />
                    <Menu.Item
                      title="Feedbacks"
                      titleStyle={styles.menuItemTitle}
                    />
                    <Divider style={styles.divider} />
                  </View>
                </TouchableWithoutFeedback>
              )}
              {user.role === "Principal" || user.role === "Director" ? null : (
              <TouchableWithoutFeedback
                onPress={() => {
                  closeMenu();
                  navigation.navigate("ContentLibrary");
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                <FontAwesome5 name="book" size={24} color="gray" />
                  <Menu.Item
                    title="ContentLibrary"
                    titleStyle={styles.menuItemTitle}
                  />
                  <Divider style={styles.divider} />
                </View>
              </TouchableWithoutFeedback>
              )}
              <TouchableWithoutFeedback
                onPress={() => {
                  closeMenu();
                  navigation.navigate("AcademicCalender");
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <MaterialIcons name="calendar-today" size={24} color="gray" />
                  <Menu.Item
                    title="Academic Calender"
                    titleStyle={styles.menuItemTitle}
                  />
                  <Divider style={styles.divider} />
                </View>
              </TouchableWithoutFeedback>
              {roleName == "Faculty"  ||roleName==="Parent"? null : (
                <TouchableWithoutFeedback
                  onPress={() => {
                    closeMenu();
                    navigation.navigate("FacultyFeedBack");
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <MaterialIcons name="feedback" size={24} color="gray" />
                    <Menu.Item
                      title="Faculty FeedBack"
                      titleStyle={styles.menuItemTitle}
                    />
                    <Divider style={styles.divider} />
                  </View>
                </TouchableWithoutFeedback>
              )}
              {user.role === "HOD" ? (
                <TouchableWithoutFeedback
                  onPress={() => {
                    closeMenu();
                    navigation.navigate("DepartmentEvent");
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <MaterialCommunityIcons name="account-group-outline" size={24} color="gray" />
                    <Menu.Item
                      title="Department Event"
                      titleStyle={styles.menuItemTitle}
                    />
                    <Divider style={styles.divider} />
                  </View>
                </TouchableWithoutFeedback>
              ) : null}
              {roleName === "Student" ||roleName ==="Parent" ? null : (
              <TouchableWithoutFeedback
                  onPress={() => {
                    closeMenu();
                    navigation.navigate("PressReport");
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <MaterialCommunityIcons name="newspaper" size={24} color="gray" />
                    <Menu.Item title="Press Report" titleStyle={styles.menuItemTitle} />
                    <Divider style={styles.divider} />
                  </View>
                </TouchableWithoutFeedback>
              )}
              {user.role === "Principal" || user.role === "Director" ? (
                <TouchableWithoutFeedback
                  onPress={() => {
                    closeMenu();
                    navigation.navigate("Indent");
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <MaterialCommunityIcons name="file-document-outline" size={24} color="gray" />
                    <Menu.Item
                      title="Indent"
                      titleStyle={styles.menuItemTitle}
                    />
                    <Divider style={styles.divider} />
                  </View>
                </TouchableWithoutFeedback>
              ) : null}
              {user.role === "Principal" || user.role === "Director" ? (
                <TouchableWithoutFeedback
                  onPress={() => {
                    closeMenu();
                    navigation.navigate("Fdp");
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <MaterialIcons name="group" size={24} color="gray" />
                    <Menu.Item title="Fdp" titleStyle={styles.menuItemTitle} />
                    <Divider style={styles.divider} />
                  </View>
                </TouchableWithoutFeedback>
              ) : null}
              {user.role === "Principal" || user.role === "Director" ? (
                <TouchableWithoutFeedback
                  onPress={() => {
                    closeMenu();
                    navigation.navigate("Odp");
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <MaterialIcons name="emoji-events" size={24} color="gray" />
                    <Menu.Item title="Odp" titleStyle={styles.menuItemTitle} />
                    <Divider style={styles.divider} />
                  </View>
                </TouchableWithoutFeedback>
              ) : null}
              {user.role === "Principal" || user.role === "Director" ? (
                <TouchableWithoutFeedback
                  onPress={() => {
                    closeMenu();
                    navigation.navigate("Bpe");
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <FontAwesome5 name="chalkboard-teacher" size={24} color="gray" />
                    <Menu.Item title="Bpe" titleStyle={styles.menuItemTitle} />
                    <Divider style={styles.divider} />
                  </View>
                </TouchableWithoutFeedback>
              ) : null}
              {roleName === "Student" ||roleName==="Parent"? null : (
                <TouchableWithoutFeedback
                  onPress={() => {
                    closeMenu();
                    navigation.navigate("AboutUs");
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <MaterialIcons name="info"  size={24} color="gray" />
                    <Menu.Item title="About Us" titleStyle={styles.menuItemTitle} />
                    <Divider style={styles.divider} />
                  </View>
                </TouchableWithoutFeedback>
              )}
                <TouchableWithoutFeedback
                  onPress={() => {
                    closeMenu();
                    navigation.navigate("InfoGalore");
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                   <FontAwesome name="globe" size={24} color="gray" />
                    <Menu.Item title="Information Galore" titleStyle={styles.menuItemTitle} />
                    <Divider style={styles.divider} />
                  </View>
                </TouchableWithoutFeedback>

              <TouchableWithoutFeedback onPress={handleLogout}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <MaterialIcons name="logout" size={24} color="gray" />
                  <Menu.Item title="Logout" titleStyle={styles.menuItemTitle} />
                </View>
              </TouchableWithoutFeedback>
              </ScrollView>
            </Menu>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Provider>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    backgroundColor: "#7292CF",
    //marginLeft:10,
  },
  headerTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    flex: 1,
    marginLeft: 25,
    //justifyContent: "space-between",
  },
  iconContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  notificationIcon: {
    marginRight: 15,
  },
  badge: {
    position: "absolute",
    right: -5,
    top: -5,
    backgroundColor: "red",
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  menuContent: {
    backgroundColor: "white",
    marginTop: 40,
    //marginLeft:-5,
    padding: 8,
    //overflow: "hidden",
  },
  menuItemTitle: {
    color: "#555555",
    fontSize: 14,
  },
  divider: {
    backgroundColor: "black", // Set divider color
    height: 1, // Thickness of the divider
    marginVertical: 10, // Space above and below the divider
  },
  scrollContainer: {
   /* maxHeight: 450,
    flexGrow: 0,
  paddingHorizontal: 10,
  paddingVertical: 5,*/ // Set your desired max height for scrollable menu
  }
  /*overlay: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Semi-transparent black
    zIndex: 100,
  },*/
});
