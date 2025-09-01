import { AntDesign, MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import CheckBox from "expo-checkbox";
import dayjs from "dayjs";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert, ScrollView, StatusBar, StyleSheet,
  Text, TouchableOpacity, View
} from "react-native";
import { FAB } from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";
import { deleteFeedbackReq, feedbackReq } from "../../../api/feedback/feedback";
import { setFeedback } from "../../redux/slices/feedback";

const Feedbacks = ({ route }) => {
  const { msgType } = route.params || {};
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const dispatch = useDispatch();
  const feedbackList = useSelector((state) => state.feedback.feedbackdata);
  const [roleName, setRoleName] = useState(null);
  const navigation = useNavigation();
  useEffect(() => {
    fetchFeedback();
  }, [dispatch]);

  useEffect(() => {
    const getRoleName = async () => {
      const localroleName = await AsyncStorage.getItem("roleName");
      setRoleName(localroleName);
    };

    getRoleName();
  }, []);
  useFocusEffect(
    useCallback(() => {
      fetchFeedback();
    }, [])
  );

  const fetchFeedback = async () => {
    setLoginErrMsg("");
    setLoginLoading(true);
    try {
      const res = await feedbackReq();
      dispatch(setFeedback(res.data));
    } catch (error) {
      setLoginErrMsg(error.message);
    } finally {
      setLoginLoading(false);
    }
  };

  const handleDelete = async () => {
    Alert.alert(
      "Confirm Deletion",
      "Are you sure you want to delete the selected feedback?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Yes",
          onPress: async () => {
            try {
              /*await Promise.all(
                selectedFeedback.map((feedbackId) =>
                  deleteFeedbackReq(feedbackId)
                )
              );*/

              const feedbackIds = selectedFeedback.join(",");

              // Pass this string to the deleteFeedbackReq function
              await deleteFeedbackReq(feedbackIds);
              fetchFeedback();
              setSelectedFeedback([]);
              setSelectAll(false);
            } catch (error) {
              setLoginErrMsg("Error deleting feedback");
            }
          },
        },
      ]
    );
  };

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedFeedback([]);
    } else {
      setSelectedFeedback(feedbackList.map((feedback) => feedback.id));
    }
    setSelectAll(!selectAll);
  };

  /*const toggleSelectFeedback = (feedbackId) => {
    setSelectedFeedback((prev) =>
      prev.includes(feedbackId)
        ? prev.filter((id) => id !== feedbackId)
        : [...prev, feedbackId]
    );
  };*/
  const toggleSelectFeedback = (feedbackId) => {
    const updatedSelected = selectedFeedback.includes(feedbackId)
      ? selectedFeedback.filter((id) => id !== feedbackId)
      : [...selectedFeedback, feedbackId];

    setSelectedFeedback(updatedSelected);
    // Uncheck "Select All" if not all items are selected
    if (updatedSelected.length !== feedbackList.length) {
      setSelectAll(false);
    } else if (updatedSelected.length === feedbackList.length) {
      setSelectAll(true);
    }
  };
  const borderColors = [
    "#4CAF50",
    "#F44336",
    "#9C27B0",
    "#2196F3",
    "#FF9800",
    "#E91E63",
    "#3F51B5",
  ];
  const renderFeedback = () => {
    if (feedbackList.length === 0) {
      return <Text style={styles.errorText}>No feedbacks found</Text>;
    }

    return feedbackList.map((feedback, index) => {
      const date = dayjs(feedback.createdDate).format("DD");
      const month = dayjs(feedback.createdDate).format("MMM");
      const isSelected = selectedFeedback.includes(feedback.id);
      const borderColor = borderColors[index % borderColors.length];
      return (
        <View style={styles.cardRow} key={feedback.id}>
          {roleName === "Faculty" && (
            <CheckBox
              value={isSelected}
              onValueChange={() => toggleSelectFeedback(feedback.id)}
              style={styles.singlecheckbox}
            />
          )}
          <View
            style={[
              styles.card,
              roleName === "Faculty" && styles.facultycard, // Apply additional styles for faculty
            ]}
          >
            <View
              style={[styles.verticalLine, { backgroundColor: borderColor }]}
            />
            <View style={styles.dateContainer}>
              <Text style={styles.dateText}>{date}</Text>
              <Text style={styles.monthText}>{month}</Text>
            </View>
            <View style={styles.contentContainer}>
              <TouchableOpacity>
                <Text
                  style={styles.titleText}
                >{`${feedback.studentRollNo} - ${feedback.studentName}`}</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("FeedbackDetails", { feedback })
              }
            >
              <MaterialIcons
                name="arrow-forward"
                size={24}
                style={styles.icon}
              />
            </TouchableOpacity>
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
          {loginLoading ? (
            <ActivityIndicator size="large" color="#7292CF" />
          ) : loginErrMsg ? (
            <Text style={styles.errorText}>{loginErrMsg}</Text>
          ) : (
            <>
              {roleName === "Faculty" && feedbackList.length > 0 && (
                <View style={styles.selectAllContainer}>
                  <View style={styles.checkboxContainer}>
                    <CheckBox
                      value={selectAll}
                      onValueChange={toggleSelectAll}
                    />
                    <Text style={styles.checkbox}>Select All</Text>
                  </View>
                  <TouchableOpacity
                    onPress={handleDelete}
                    disabled={selectedFeedback.length === 0}
                    style={styles.deleteButton}
                  >
                    <AntDesign
                      name="delete"
                      size={24}
                      color={selectedFeedback.length === 0 ? "#ccc" : "black"}
                    />
                  </TouchableOpacity>
                </View>
              )}
              {renderFeedback()}
            </>
          )}
        </View>
      </ScrollView>
      {roleName === "Faculty" && (
        <TouchableOpacity>
          <FAB
            style={styles.fab}
            icon="plus"
            color="white"
            onPress={() => navigation.navigate('AddFeedback')}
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
  },
  
  backgroundcard: {
    flex:1,
    marginTop: 58,
    backgroundColor: "white",
    //borderRadius: 20,
    padding: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    height: "100%",
   
  },

  selectAllContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    justifyContent: "space-between",
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  deleteButton: {
    marginLeft: "auto",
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
    margin: 0,
    backgroundColor: "white",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    alignItems: "center",
  width: "100%",
  },
  facultycard: {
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
    alignItems: "center",
    width: "90%",
  },
  dateContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingRight: 10,
    borderRightWidth: 1,
    borderRightColor: "gray",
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
    color: "black",
  },
  icon: {
    alignSelf: "center",
    color: "#7292CF",
    // marginTop: 10,
  },
  errorText: {
    color: "black",
    marginBottom: 20,
    fontSize: 18,
    textAlign: "center",
  },
  /*noFeedbackText: {
    textAlign: "center",
    fontSize: 18,
    color: "grey",
  },*/
  fab: {
    position: "absolute",
    margin: 16,
    right: 0,
    bottom: 30,
    backgroundColor: "#7292CF",
    color: "white",
  },
  checkbox: {
    marginLeft: 5,
  },
  singlecheckbox: {
    marginRight: 10,
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%", // Make sure the row takes full width
    //alignItems: 'flex-start', // Align items to the top
     marginVertical: 5, // Optional margin for spacing between rows
  },
});

export default Feedbacks;
