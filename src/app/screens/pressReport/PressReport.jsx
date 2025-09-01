import React, { useCallback, useEffect, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import {
  ActivityIndicator, ScrollView, StatusBar, StyleSheet,
  Text, TouchableOpacity, View, Alert
} from "react-native";
import { AntDesign } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { PressRepReq, deletePressRepReq } from "../../../api/pressrepapi/pressrep";
import { FAB } from "react-native-paper";
import { PressRep } from "../../redux/slices/reportslice";
import { MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { authAxios, publicAxios, defaultAxios } from "../../../api/config";
import { ApiKey } from "../../../api/endpoint";
const PressReport = ({ route }) => {
  const { msgType } = route.params || {};
  const reportList = useSelector(
    (state) => state.PressRep.reportList
  );
  console.log(reportList, "reportList");
  const departmentId = useSelector((state) => state.profile.profileuser.data.departmentId);
  const department = useSelector((state) => state.profile.profileuser.data.department);
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [roleName, setRoleName] = useState("");
  const [attachments, setAttachments] = useState([]);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [userName, setuserName] = useState("");

  useEffect(() => {
    fetchReport();
  }, [dispatch]);

  const fetchReport = async () => {

    setLoginErrMsg("");
    setLoginLoading(true);
    try {


      const role = await AsyncStorage.getItem("roleName");
      const userName = await AsyncStorage.getItem("userName");
      setRoleName(role); // Set the roleName state
      setuserName(userName);
      const res = await PressRepReq(46, 0);

      dispatch(PressRep(res.data));
      if (res.data.length <= 0) {
        setLoginErrMsg("No pressreport  found");
      }
    } catch (error) {
      setLoginErrMsg(error.message);
    } finally {
      setLoginLoading(false);
    }
  };
  useFocusEffect(
    useCallback(() => {
      fetchReport();
    }, [])
  );
  const handleAddReport = () => {
    navigation.navigate("AddPressReport");

  };
  const formatDate = (dateString) => {
    return dayjs(dateString).format("DD MMM YY"); // Customize the format as needed
  };
  const ViewAttachments = async (id) => {
    try {

      const type = "PressReport";

      const response = await authAxios.get(
        `${ApiKey.viewAttachments}/${id}/${type}`
      );
      setAttachments(response.data);
      navigation.navigate("ViewPressReport", {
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
      "Are you sure you want to delete the selected pressreport?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Yes",
          onPress: async () => {
            try {
              const res = await deletePressRepReq(id);

              if (res && res.data === 200) {
                Alert.alert("Success", "pressreport deleted successfully!", [
                  {
                    text: "OK",
                    onPress: fetchReport, // Call fetchAssignments after deletion
                  },
                ]);
              } else {
                Alert.alert(
                  "Error",
                  "Failed to delete pressreport. Please try again."
                );
              }
            } catch (error) {
              // console.error("Error deleting contentLib:", error);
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

            reportList.map((content, index) => {
              // Parse the data field
              const eventData = JSON.parse(content.data);
              const files = content.files;
              const Id = content.id;
              let description = "";
              if (eventData.PressReportsType === "Function") {
                description = eventData.DescriptionOfFunction;
              } else if (eventData.PressReportsType === "Event") {
                description = eventData.DescriptionOfEvent;
              } else if (eventData.PressReportsType === "Award") {
                description = eventData.DescriptionOfAward;
              } else if (eventData.PressReportsType === "Others") {
                description = eventData.DescriptionOfOthers;
              }
              return (
                <View key={index} style={styles.card}>
                  <View style={styles.row}>
                    <Text style={styles.label}>Name Of NewsPaper</Text>
                    <Text style={styles.value}>{eventData.NameOfNewspaper || 'N/A'}</Text>
                  </View>
                  <View style={styles.row}>
                    <Text style={styles.label}>PressReports Type</Text>
                    <Text style={styles.value}>{eventData.PressReportsType || 'N/A'}</Text>
                  </View>
                  <View style={styles.row}>
                    <Text style={styles.label}>Newspaper Edition</Text>
                    <Text style={styles.value}>{eventData.NewspaperEdition || 'N/A'}</Text>
                  </View>
                  <View style={styles.row}>
                    <Text style={styles.label}>Published Date</Text>
                    <Text style={styles.value}>{eventData.DateOfPublished}</Text>
                  </View>
                  <View style={styles.row}>
                    <Text style={styles.label}>Description</Text>
                    <Text style={styles.value}>{description  || 'N/A'}</Text>
                  </View>

                  {roleName === "Faculty" && (
                    <View style={styles.buttonContainer}>
                      {content.files && content.files.length > 0 && (
                        <TouchableOpacity
                          style={styles.downloadButton}
                          onPress={() => ViewAttachments(content.id)}
                        >
                          <Text style={styles.downloadButtonText}>View Attachments</Text>
                        </TouchableOpacity>
                      )}
                      <TouchableOpacity
                        style={styles.button}
                        onPress={() =>
                          navigation.navigate("AddPressReport", {
                            PressReportData: eventData,
                            files,
                            Id,
                            //title: "Edit Assignment",
                          })
                        }
                      >
                        <AntDesign name="edit" size={24} color="black" />
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.button}
                        onPress={() => handleDelete(content.id)}
                      >
                        <AntDesign name="delete" size={24} color="red" />
                      </TouchableOpacity>
                    </View>
                  )}

                  {(roleName === "Parent" || roleName === "Student") && (
                    <View style={styles.buttonContainer}>
                      {content.files && content.files.length > 0 && (
                        <TouchableOpacity
                          style={styles.downloadButton}
                          onPress={() => ViewAttachments(content.id)}
                        >
                          <Text style={styles.downloadButtonText}>View Attachment</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  )}
                </View>
              );
            })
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
            onPress={handleAddReport}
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
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,  // Adjust shadow transparency
    shadowRadius: 5,  // Spread of the shadow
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
    bottom: -10,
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
    marginRight: "auto"
  },
  downloadButtonText: {
    color: "#FFF",
    fontWeight: "bold",
  },
});

export default PressReport;
