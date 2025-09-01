import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import * as Linking from "expo-linking";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert, Image, StyleSheet, Text,
  TextInput,
  TouchableOpacity, View
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";
//import SegmentedControlTab from "react-native-segmented-control-tab";
//import Icon from "react-native-vector-icons/MaterialIcons";
import { useDispatch } from "react-redux";
import { userLoginReq } from "../../../api/authapi/loginrequest";
import { fetchNotificationsReq } from "../../../api/notificationapi/notification";
import {
  fetchProfileByFacultyReq, fetchProfileByParentReq,viewAttachmentsReq
} from "../../../api/profileapi/profilerequest";
import { login } from "../../redux/slices/authslice";
import { Notifications } from "../../redux/slices/notificationslice";
import { profile ,profileAtttachments} from "../../redux/slices/profileslice";
import { authAxios } from "../../../api/config";
import { ApiKey } from "../../../api/endpoint";
import {MaterialIcons} from "@expo/vector-icons";
const LoginPage = () => {
  const [mobileNo, setMobileNumber] = useState("");
  const [username, setUsername] = useState(""); // State for username
  const [password, setPassword] = useState(""); // State for password
  //const [useMobileLogin, setUseMobileLogin] = useState(false); // Toggle between mobile and username/password
  const [selectedIndex, setSelectedIndex] = useState(0); // State for Segmented Control
  const [showPassword, setShowPassword] = useState(false);
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [permissionGranted, setPermissionGranted] = useState(false);
  const logo = require("../../assets/logo1.png"); // Update the path as needed
  const values = ["Student", "Parent", "Faculty"];

  useFocusEffect(
    useCallback(() => {
      // Clear inputs when the screen is focused
      setMobileNumber("");
      setUsername("");
      setPassword("");
      setLoginErrMsg("");
      checkPermissionStatus();
      setLoginLoading(false);
    }, [])
  );

  const checkPermissionStatus = async () => {
    const permission = await AsyncStorage.getItem("phone_permission");
    return permission === "granted";
  };

  const handleContactAdmin = async () => {
    Alert.alert(
      "Phone State Permission",
      "This app needs access to your phone state to contact the admin.",
      [
        {
          text: "Cancel",
          onPress: () => {
            console.log("Permission denied");
          },
          style: "cancel",
        },
        {
          text: "OK",
          onPress: async () => {
            await requestPhonePermission();
            openDialer(); // Open dialer after simulating permission granted
          },
        },
      ]
    );
  };

  const requestPhonePermission = async () => {
    // Simulate permission granted
    await AsyncStorage.setItem("phone_permission", "granted");
    console.log("Phone state permission granted");
  };

  // Function to open the dialer
  const openDialer = () => {
    const phoneNumber = "9443783329"; // Replace with the admin's phone number
    const url = `tel:${phoneNumber}`;
    Linking.openURL(url).catch((err) => {
      console.error("Unable to open dialer:", err);
    });
  };

  const handleSignIn = async () => {
    
    setLoginErrMsg("");
    setLoginLoading(true);
    try {
    
      let loginParams;
      if (selectedIndex === 0 || selectedIndex === 1) {
        // Handle mobile number login (for student/parent role)
        loginParams = {
          mobileNo,
          role: selectedIndex === 0 ? "student" : "parent", // Assign role as 'parent' for index 0
        };
      } else {
       
        loginParams = {
          username,
          password,
          role: "faculty", 
        };
      }

      
      const res = await userLoginReq(loginParams);
      dispatch(login(res));
   
      let profileData;
      let viewAttachmentsData;
      let UserId;
      if (res.data.userRole === "Parent" || res.data.userRole === "Student") {
       
        profileData = await fetchProfileByParentReq(); // Fetch student data
        console.log(profileData,"profile");
        dispatch(profileAtttachments({ data: [] }));
      /*UserId= profileData.data.id; 
      viewAttachmentsData = await authAxios.get(
        `${ApiKey.viewAttachments}/${UserId}/Student`
      );*/
      } else if (res.data.userRole === "Faculty") {
        profileData = await fetchProfileByFacultyReq(); // Fetch faculty data
        UserId= profileData.data.id; 
       viewAttachmentsData = await viewAttachmentsReq(UserId,"Faculty")
       
       
       if (viewAttachmentsData.error && viewAttachmentsData.message === "NotFound") {
       
        //console.log(viewAttachmentsData.errorMsg); // Log the warning
        dispatch(profileAtttachments(viewAttachmentsData));
      } else if (viewAttachmentsData.error) {
        throw new Error(viewAttachmentsData.errorMsg); // Throw other errors
        dispatch(profileAtttachments(viewAttachmentsData));
      } else {
        dispatch(profileAtttachments(viewAttachmentsData));
      }
    
      }

    
      dispatch(profile(profileData));
     
      const notificationData = await fetchNotificationsReq(); 
      dispatch(Notifications(notificationData)); 
     
      navigation.navigate("Dashboard");
    } catch (error) {
      // Handle API errors
      if (error.errorMsg) {
        setLoginErrMsg(error.errorMsg); // Use the error message from the error object
    } else if(error.message) {
        setLoginErrMsg(error.message);
    }
    } finally {
      setLoginLoading(false);
    }
  };
  /*const toggleSwitch = (val) => {
    setUseMobileLogin(val);
    // Clear the opposite fields when the switch is toggled
    if (val) {
      setUsername("");
      setPassword("");
    } else {
      setMobileNumber("");
    }
  };*/
  const handleIndexChange = (index) => {
    setSelectedIndex(index);
    if (index === 0) {
      // When switching to Student tab, clear mobile number and other fields
      setMobileNumber("")
      setUsername("");
      setPassword("");
      setLoginErrMsg("");
    } else if (index === 1) {
      // When switching to Parent tab, clear mobile number
      setMobileNumber("");
      setLoginErrMsg("");
    } else {
      // When switching to Faculty tab, clear mobile number
      setMobileNumber("");
      setUsername("");
      setPassword("");
      setLoginErrMsg("");
    }
  };

  return (
    <LinearGradient
      colors={["#fff", "#8b8bff"]} // Replace with your gradient colors
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.header}>
          <Image source={logo} style={styles.image} />
        </View>

        <View style={styles.form}>
          {/*<View style={styles.headerWithSwitch}>*/}

          <View style={styles.segmentedControlContainer}>
           {/* <SegmentedControlTab
              values={values}
              selectedIndex={selectedIndex}
              onTabPress={handleIndexChange}
              tabsContainerStyle={styles.tabsContainer}
              tabStyle={styles.tabStyle}
              activeTabStyle={styles.activeTabStyle}
              tabTextStyle={styles.tabTextStyle}
              activeTabTextStyle={styles.activeTabTextStyle}
            />*/}
            <View style={styles.tabRow}>
  {values.map((value, index) => {
    const isActive = selectedIndex === index;
    return (
      <View key={index} style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tabStyle, isActive && styles.activeTabStyle]}
          //onPress={() => setSelectedIndex(index); setLoginErrMsg("");}
          onPress={() => {
    setSelectedIndex(index);
    setLoginErrMsg(""); // 👈 CLEAR THE ERROR MESSAGE ON TAB CHANGE
  }}
        >
          <Text style={[styles.tabTextStyle, isActive && styles.activeTabTextStyle]}>
            {value}
          </Text>
        </TouchableOpacity>
      </View>
    );
  })}
</View>
          </View>
          {/*</View>*/}
          <Text style={styles.title}>Dear {values[selectedIndex]}!</Text>

          {selectedIndex === 0 || selectedIndex === 1 ? (
            <>
              <Text style={styles.subtitle}>Login with your mobile number</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Mobile Number"
                  placeholderTextColor="#fff"
                  value={mobileNo}
                  onChangeText={(text) => {
                    const sanitizedText = text.replace(/[^0-9]/g, "");
                    if (sanitizedText.length <= 10) {
                      setMobileNumber(sanitizedText);
                    }
                  }}
                  keyboardType="numeric"
                  maxLength={10}
                />
                <MaterialIcons name="phone" size={24} color="white" />
              </View>
            </>
          ) : (
            <>
              <Text style={styles.subtitle}>
                Login with your credentials
              </Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Username"
                  placeholderTextColor="#fff"
                  value={username}
                  onChangeText={setUsername}
                />
                <MaterialIcons name="person" size={24} color="white" />
              </View>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  placeholderTextColor="#fff"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <MaterialIcons
                    name={showPassword ? "visibility" : "visibility-off"}
                    size={24}
                    color="white"
                  />
                </TouchableOpacity>
              </View>
            </>
          )}

          <TouchableOpacity
            style={[
              styles.button,
              {
                backgroundColor:
                  selectedIndex === 0 || selectedIndex === 1
                    ? mobileNo.length === 10
                      ? "#275629"
                      : "#467606"
                    : username && password
                    ? "#275629"
                    : "#467606",
              },
            ]}
            onPress={handleSignIn}
            disabled={
              selectedIndex === 0 || selectedIndex === 1
                ? mobileNo.length !== 10
                : !username || !password
            }
          >
            <Text style={styles.buttonText}>Login</Text>
            {loginLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <MaterialIcons
                name="arrow-forward"
                size={24}
                color="white"
                style={styles.icon}
              />
            )}
          </TouchableOpacity>
          {!!loginErrMsg && <Text style={styles.errorText}>{loginErrMsg}</Text>}
          <Text style={styles.footerText}>
            <TouchableOpacity
              onPress={handleContactAdmin}
              style={styles.contactAdminLink}
            >
              <Text style={styles.linkText}>
                To know your login info? Contact admin
              </Text>
            </TouchableOpacity>
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
  },
  header: {
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  image: {
    width: 200,
    height: 200,
  },
  form: {
    padding: 20,
  },
 /* headerWithSwitch: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },*/
  title: {
    marginTop: 10,
    fontSize: 28,
    color: "#275629",
    fontWeight: "bold",
    textAlign: "left",
    marginBottom: 10,
  },

  segmentedControlContainer: {
    marginTop: 0,
    marginHorizontal: 20,
    marginBottom: 20,
  //  alignItems: "center",
  },
  tabRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  //  marginVertical: 16,
  },
  tabsContainer: {
    /*height: 40,
    width: 200, // Adjust the width as needed
    borderRadius: 25,
    backgroundColor: "#569108", // Light gray background for inactive tabs
    overflow: "hidden", // Ensures the border radius is respected*/
     borderRadius: 25,
   backgroundColor: "#569108",
    overflow: "hidden",
    height: 40,
    width: 110,
  },
  tabStyle: {
    borderColor: "transparent",
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
     paddingHorizontal: 20,
    paddingVertical: 10,
    //backgroundColor: "transparent",
    //borderColor: "transparent",
  },
  activeTabStyle: {
    backgroundColor: "#275629", // Purple color for active tab
    borderRadius: 25, // Fully rounded corners for the active tab
  },
  tabTextStyle: {
    color: "white", // Purple text for inactive tabs
    fontWeight: "bold",
  },
  activeTabTextStyle: {
    color: "#FFFFFF", // White text for active tab
  },
  subtitle: {
    fontSize: 18,
    color: "#275629",
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#F2E905",
    marginBottom: 20,
  },
  input: {
    flex: 1,
    color: "#FFF",
    paddingLeft: 10,
    fontSize: 20,
    //fontWeight: "bold",
  },
  /*inputlabel: {
    color: "#F2E905",
    fontSize: 18,
    marginBottom: 5,
  },*/
  button: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderRadius: 25,
    marginBottom: 20,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    //justifyContent: "flex-end",
  },
  icon: {
    marginLeft: 20,
  },
  errorText: {
    color: "red",
    marginTop: 10,
    textAlign: "center",
  },
  footerText: {
    textAlign: "center",
    color: "white",
    marginTop: 30,
  },
  contactAdminLink: {
    alignItems: "center",
  },
  linkText: {
    color: "#275629", //"#F2E905",
    textDecorationLine: "underline",
    fontWeight:"bold",
    //fontSize: 18,

  },
});

export default LoginPage;
