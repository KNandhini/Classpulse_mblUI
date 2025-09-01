import { MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator, ScrollView, StatusBar, Text, TouchableOpacity, View
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { updateNotifications } from "../../../api/notificationapi/notification";
const Notifications = () => {
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const notifications = useSelector(
    (state) => state.notification.notifications.data
  );
  const borderColors = [
    "#4CAF50",
    "#F44336",
    "#9C27B0",
    "#2196F3",
    "#FF9800",
    "#E91E63",
    "#3F51B5",
  ];
  const [roleName, setRoleName] = useState(null);
  useEffect(() => {
    const getRoleName = async () => {
      const storedRoleName = await AsyncStorage.getItem("roleName");
      setRoleName(storedRoleName);
    };

    getRoleName();
  }, []);
  // Function to handle navigation based on msgType
  const handleNavigation = (msgType) => {
   
    switch (msgType) {
      case "Announcement":
        navigation.navigate("Announcements", { msgType });
        break;
      case "Attendance":
        navigation.navigate("Attendance", { msgType });
        break;
      case "Feedback":
        navigation.navigate("Feedbacks", { msgType });
        break;
      default:
        console.log("Unknown message type:", msgType);
    }
  };
  useEffect(() => {
    const fetchAndUpdateNotifications = async () => {
      if (roleName === "Parent") {
        const feedbackNotifications = notifications.filter(notification => notification.msgType === "Feedback");
        
        if (feedbackNotifications.length > 0) {
          //setLoginLoading(true);
          try {          
          
            const res = await updateNotifications();
            
            // Dispatch action to update notifications in Redux
           // dispatch(updateNotificationsAction(updatedNotifications));
          
          } catch (error) {
            //setLoginLoading(false);
            setLoginErrMsg('Failed to update notifications.');
          }/*finally {
            setLoading(false); 
          }*/
        }
      }
    };

    fetchAndUpdateNotifications();
  }, [notifications, roleName]);

  useEffect(() => {
    if (notifications.length <= 0) {
      setLoginErrMsg("No notifications found");
    } else {
      setLoginErrMsg(""); 
    }
  }, [notifications]);
  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        
        <View style={styles.backgroundcard}>
        <View>
            {loginLoading ? (
              <ActivityIndicator
                size="large"
                color="#7292CF"
               
              />
            ) : (
              <>
                {notifications.length > 0 ? (
                  notifications.map((notification, index) => {
                    const borderColor =
                      borderColors[index % borderColors.length];

                    return (
                      <View key={index} style={styles.card}>
                        <View
                          style={[
                            styles.verticalLine,
                            { backgroundColor: borderColor },
                          ]}
                        />
                        <View style={styles.contentContainer}>
                          <Text style={styles.msgType}>
                            {notification.msgType}
                          </Text>
                          <Text style={styles.notificationMsg}>
                            {notification.notificationMsg}
                          </Text>
                        </View>
                        <TouchableOpacity
                          onPress={() =>
                            handleNavigation(notification.msgType)
                          }
                        >
                          <MaterialIcons
                            name="arrow-forward"
                            size={24}
                            style={styles.icon}
                          />
                        </TouchableOpacity>
                      </View>
                    );
                  })
                ) : (
                  <Text style={styles.errorText}>{loginErrMsg}</Text>
                )}
              </>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
const styles = {
  wrapper: {
    flex: 1,
    //backgroundColor: "#7292CF",
  },

  container: {
    flexGrow: 1,

    //padding: 20,
  },
  /*headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20

  },
  headerTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  headerDone: {
    color: "white",
    fontSize: 16,
  },*/
  backgroundcard: {
    flex: 1,
    marginTop: 58,
    backgroundColor: "white",
    //borderRadius: 20,
    padding: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    height: "100%",
  },
 
  verticalLine: {
    width: 5,
    height: "100%",
    borderRadius: 2.5,
    marginRight: 10,
  },
  card: {
    flexDirection: "row",
    padding: 0,
    margin: 10,
    backgroundColor: "white",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  contentContainer: {
    padding: 5,
    flex: 1,
  },
  msgType: {
    fontSize: 14,
    fontWeight: "bold",
    color: "black",
  },
  icon: {
    alignSelf: "center",
    color: "#7292CF",
    marginTop: 10,
  },
  notificationMsg: {
    fontSize: 14,
    color: "gray",
    marginTop: 2,
  },
  
  errorText: {
    color: "black",
    marginTop: 15,
    textAlign: "center",
    fontSize: 18,
  },
};

export default Notifications;
