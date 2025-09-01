import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useEffect, useState } from "react";

import { AntDesign } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import dayjs from 'dayjs';

import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { FAB } from "react-native-paper";
import {
  deleteAssignmentReq,
  getAssignmentReq,
} from "../../../api/assignmentapi/assignment";
import { authAxios, publicAxios, defaultAxios } from "../../../api/config";
import { ApiKey } from "../../../api/endpoint";
const Assignments = () => {
  const [assignmentDetails, setAssignmentDetails] = useState([]);
 
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [roleName, setRoleName] = useState("");
  const navigation = useNavigation();
  const [attachments, setAttachments] = useState([]);
  useEffect(() => {
    fetchAssignments();
  }, []);
  const fetchAssignments = async () => {
    setLoginErrMsg("");
    setLoginLoading(true);
    try {
      
      // const id = await AsyncStorage.getItem("id");
      const role = await AsyncStorage.getItem("roleName");
      setRoleName(role); // Set the roleName state

      const res = await getAssignmentReq();

      setAssignmentDetails(res.data);
console.log(res.data,"assignmnet");
      if (res.data.length <= 0) {
        setLoginErrMsg("No assignments found");
      }
    } catch (error) {
      setLoginErrMsg(error.message);
    } finally {
      setLoginLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchAssignments();
    }, [])
  );
  {
    /*const handleEditAssignment = (assignment) => {
    navigation.navigate('AddAssignment', {
      assignment, // Pass the assignment details for editing
      onGoBack: fetchAssignments, // Pass the fetchAssignments callback
    });
  };*/
  }

  // Navigate to Add Assignment page without assignment data for creating new
  const handleAddAssignment = () => {
    navigation.navigate("AddAssignment");
    // , {
    //   onGoBack: fetchAssignments, // Pass the fetchAssignments callback
    // }
  };
  // Function to format date using dayjs.js
  const formatDate = (dateString) => {
    return dayjs(dateString).format("DD MMM YY"); // Customize the format as needed
  };
  /*const handleDelete = async (id) => {
    try {
      const res = await deleteAssignmentReq(id);
       if(res.data===200)
       {
       Alert.alert("Success", "Assignment deleted successfully!", [
        {
          text: "OK",
          onPress: fetchAssignments,  // Call fetchAssignments after deletion
        },
      ]);
    }
    } catch (error) {
      setLoginErrMsg(error.errorMsg);
    }
  };*/
  const ViewAttachments = async (id) => {
    try {
   
      const type = "Assignment";

      const response = await authAxios.get(
        `${ApiKey.viewAttachments}/${id}/${type}`
      );
      setAttachments(response.data);
      navigation.navigate("ViewAttachments", {
        data: response.data,
        attachmentId: id,
      });
    } catch (error) {
      Alert.alert("Error", "Failed to fetch attachments");
    }
  };
  const handleDelete = async (id) => {
    Alert.alert(
      "Confirm Deletion",
      "Are you sure you want to delete the selected assignment?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Yes",
          onPress: async () => {
            try {
              const res = await deleteAssignmentReq(id);

              if (res && res.data === 204) {
                Alert.alert("Success", "Assignment deleted successfully!", [
                  {
                    text: "OK",
                    onPress: fetchAssignments, // Call fetchAssignments after deletion
                  },
                ]);
              } else {
                Alert.alert(
                  "Error",
                  "Failed to delete assignment. Please try again."
                );
              }
            } catch (error) {
              // console.error("Error deleting assignment:", error);
              setLoginErrMsg(error.errorMsg);
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.backgroundcard}>
          {loginLoading ? (
            <ActivityIndicator size="large" color="#7292CF" />
          ) : (
            assignmentDetails.map((details, index) => (
              <View key={index} style={styles.card}>
                <View style={styles.row}>
                  <Text style={styles.profileInfo}>
                    {" "}
                    {details.subjectName} - {details.subjectCode}
                  </Text>
                </View>
                <View style={styles.row}>
                  <Text style={styles.label}>Title</Text>
                  <Text style={styles.value}>{details.title}</Text>
                </View>
                <View style={styles.row}>
                  <Text style={styles.label}>Description</Text>
                  <Text style={styles.value}>{details.description}</Text>
                </View>
                <View style={styles.row}>
                  <Text style={styles.label}>Assigned by</Text>
                  <Text style={styles.value}>{details.facultyName}</Text>
                </View>
                <View style={styles.row}>
                  <Text style={styles.label}>Assigned date</Text>
                  <Text style={styles.value}>
                    {formatDate(details.createdDate)}
                  </Text>
                </View>
                <View style={styles.row}>
                  <Text style={styles.label}>Last submission date</Text>
                  <Text style={styles.value}>
                    {formatDate(details.dueDate)}
                  </Text>
                </View>
                {roleName === "Faculty" && (
                  <View style={styles.buttonContainer}>
                    {details.fileList && details.fileList.length > 0 && (
                      <TouchableOpacity
                        style={styles.downloadButton}
                        onPress={() => ViewAttachments(details.id)}
                      >
                        <Text style={styles.downloadButtonText}>
                          View Attachment
                        </Text>
                      </TouchableOpacity>
                    )}
                    <TouchableOpacity
                      style={styles.button}
                      onPress={() =>
                        navigation.navigate("AddAssignment", {
                          assignment: details,
                          headertitle: "Edit Assignment",
                          //   onGoBack: fetchAssignments,
                        })
                      }
                    >
                      <AntDesign name="edit" size={24} color="black" />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.button}
                      onPress={() => handleDelete(details.id)}
                    >
                      <AntDesign name="delete" size={24} color="red" />
                    </TouchableOpacity>
                  </View>
                )}

                {(roleName === "Parent" || roleName === "Student") && (
                  <View style={styles.buttonContainer}>
                    {/* Only show View Attachments if fileList exists and has files */}
                    {details.fileList && details.fileList.length > 0 && (
                      <TouchableOpacity
                        style={styles.downloadButton}
                        onPress={() => ViewAttachments(details.id)}
                      >
                        <Text style={styles.downloadButtonText}>
                          View Attachments
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                )}
              </View>
            ))
          )}
          {!!loginErrMsg && <Text style={styles.errorText}>{loginErrMsg}</Text>}
        </View>
      </ScrollView>
      {roleName === "Faculty" && (
        <TouchableOpacity>
          <FAB
            style={styles.fab}
            //small={false}
            icon="plus"
            color="white"
            onPress={handleAddAssignment}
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
    //paddingTop: 20,
    // borderRadius:20,
    //backgroundColor: '#f2f2f2',
  },

  card: {
    margin: 10,
    padding: 15,
    backgroundColor: "white",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },

  backgroundcard: {
    flex: 1,
    marginTop: 55,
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
  profileInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 1,
    borderWidth: 1,
    borderColor: "#7292CF",
    color: "#7292CF",
    backgroundColor: "#E6EFFF",
    borderRadius: 10,
    //marginBottom: 20,
    padding: 10,
  },
 /* divider: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginVertical: 10,
  },*/

  row: {
    flexDirection: "column",
    // justifyContent: "space-between",
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    color: "#000",
    fontWeight: "bold",
    marginBottom: 5,
  },
  value: {
    fontSize: 16,
    color: "#555",
  },

  buttonContainer: {
    flexDirection: "row", // Align buttons in a row
    justifyContent: "flex-end", // Align buttons to the right
    alignItems: "center", // Center align buttons vertically if needed
    marginTop: 0,
    // marginTop:10
    // Optional: add margin to separate from content above
  },
  button: {
    marginLeft: 10,
    padding: 2, // Space between buttons
    marginBottom: 0,
    marginTop: 0,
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
    marginBottom: 20,
    fontSize: 18,
    textAlign: "center",
    marginTop: 10,
    padding: 10,
  },
  downloadButton: {
    backgroundColor: "#7292CF",
    padding: 10,
    borderRadius: 5,
    marginRight:"auto"
  },
  downloadButtonText: {
    color: "#FFF",
    fontWeight: "bold",
  },
});

export default Assignments;
