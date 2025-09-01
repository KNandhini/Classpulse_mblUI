import { MaterialIcons } from "@expo/vector-icons"; 
import { useNavigation } from "@react-navigation/native";
//import moment from "moment";
import React, { useEffect, useState } from "react";
import {
  ScrollView, StatusBar, StyleSheet,
  Text, TouchableOpacity, View,Image
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { fetchBirthdaydetails } from "../../../api/brithdayapi/birthday";
import { setEvents } from "../../redux/slices/birthdayslice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import maleicon from '../../assets/maleicon.png';
import femaleicon from '../../assets/femaleicon.png';
const Birthday = () => {
  const [activeTab, setActiveTab] = useState("Student");
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const StudentEvents = useSelector((state) => state.birthday.studentEvents);
  const FacultyEvents = useSelector((state) => state.birthday.facultyEvents);
 
  
  const role = useSelector((state) => state.auth.user.data.userRole);
  console.log(role,"role");
  const [roleName, setRoleName] = useState(null);

  useEffect(() => {
    const getRoleName = async () => {
      const roleName = await AsyncStorage.getItem("roleName");
      setRoleName(roleName); // or any other logic to use the roleName
    };
  
    getRoleName();
  }, []);
  //const {roleName} =  AsyncStorage.getItem("roleName");
  console.log(roleName,"rolename");
  useEffect(() => {

    fetchEvents(role);
  }, [dispatch]);

  const fetchEvents = async (roles) => {
    
    setLoginErrMsg("");
    try {
      const res = await fetchBirthdaydetails(roles);
      const birthday = res.data;
      dispatch(setEvents({ roleName, birthday }));
      /*if (birthday?.length <= 0) {
        const message =
          roleName === "Faculty"
            ? `No faculty birthday found`
            : `No student birthday found`;
        setLoginErrMsg(message);
      }*/
    } catch (error) {
      setLoginErrMsg(error.message);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };
  const borderColors = ["#4CAF50", "#F44336", "#9C27B0", "#2196F3", "#FF9800", "#E91E63", "#3F51B5"];

  const renderEvents = (filteredEvents) => {
    
    // If filteredEvents is undefined or an empty array, return a message
    if (!filteredEvents || filteredEvents.length === 0) {
      return <Text style={styles.errorText}>No birthday events found</Text>;
    }
  
    return filteredEvents.map((birthday, index) => {
      // Safely set the border color using modulus
      const borderColor = borderColors[index % borderColors.length];
  
      return (
      //const borderColor = borderColors[index % borderColors.length],
      <View key={index} style={styles.card}>
        <View style={[styles.verticalLine, { backgroundColor: borderColor }]} />
          <View style={styles.dateContainer}>
          <Image
          source={
            birthday.gender === "Male"
              ? maleicon
              : femaleicon
          }
          style={styles.genderIcon}
        />
          </View>
        <View style={styles.contentContainer}>
          <Text style={styles.titleText}>Name: {birthday.name}</Text>
          <Text style={styles.descriptionText}>Department: {birthday.departmentName}</Text>
          <Text style={styles.descriptionText}>Year: {birthday.year}</Text>
        </View>
      </View>
    );
  });
  };

  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.backgroundcard}>
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={styles.tab}
              onPress={() => handleTabChange("Student")}
            >
              <Text style={activeTab === "Student" ? styles.activeTabText : styles.tabText}>
                Student
              </Text>
              {activeTab === "Student" && <View style={styles.underline} />}
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.tab}
              onPress={() => handleTabChange("Faculty")}
            >
              <Text style={activeTab === "Faculty" ? styles.activeTabText : styles.tabText}>
                Faculty
              </Text>
              {activeTab === "Faculty" && <View style={styles.underline} />}
            </TouchableOpacity>
          </View>
          {loginLoading ? (
              <ActivityIndicator
                size="large"
                color="#7292CF"

              />
            ) : activeTab === "Student" ? (
              renderEvents(StudentEvents, true)
            ) : (
              renderEvents(FacultyEvents, false)
            )}
          {!!loginErrMsg ? <Text style={styles.errorText}>{loginErrMsg}</Text> : null}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    //backgroundColor: "#7292CF",
  },
  
  container: {
    flexGrow: 1,
   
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
  verticalLine: {
    width: 5,
    height: "100%",
    borderRadius: 2.5,
    marginRight: 10,
  },
  card: {
    flexDirection: "row",
    padding: 10,
    margin: 5,
    backgroundColor: "white",
    borderRadius: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    borderRadius:10
  },
  dateContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingRight: 10,
    borderRightWidth: 1, // Set the width of the right border
    borderRightColor: "gray", // Set the color of the right border
  },
  dateText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  monthText: {
    fontSize: 14,
    color: "grey",
  },
  contentContainer: {
    padding: 10,
    flex: 1,
    paddingRight: 10,
  },
  titleText: {
    fontSize: 14,
    fontWeight: "bold",
    //color: "#7292CF",
    color:"black"
  },
  /*descriptionText: {
    fontSize: 14,
    color: "grey",
  },*/
  icon: {
    alignSelf: "center",
    color: "#7292CF",
    marginTop:10
  },
  errorText: {
    color: "black",
    marginBottom: 20,
    fontSize:18,
    textAlign:"center"
  },
  genderIcon: {
    width: 50,  // Set the width of the icon
    height: 50, // Set the height of the icon
    resizeMode: "contain", // Ensure the image scales to fit without distortion
  },
 /* loadingIndicator: {
    position: "absolute",
    alignSelf: "center",
    zIndex: 1, // Ensure the loading indicator is on top
   // top: 140, // Position indicator above the calendar
  },*/
  
});

export default Birthday;
