// DetailsScreen.js
import { useNavigation, useRoute } from "@react-navigation/native";
import dayjs from "dayjs";
import React from "react";
import { useState, useEffect } from "react";

import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Platform,

} from "react-native";
//import Icon from "react-native-vector-icons/MaterialIcons";
import {updateBpeReq} from "../../../api/bpeapi/bpe";
import * as Notifications from "expo-notifications";
import { authAxios, publicAxios } from "../../../api/config";
import { ApiKey } from "../../../api/endpoint";
import * as FileSystem from "expo-file-system";

const DetailsScreen = () => {
  const route = useRoute();
  const { bpe,LoginFacultyName  } = route.params;
  console.log(LoginFacultyName,"LoginFacultyName");
  const formdate = dayjs(bpe.formDate).format("DD-MMM-YYYY");
  const navigation = useNavigation();
  const [loginLoading, setLoginLoading] = useState(false);
  const [approveLoading, setApproveLoading] = useState(false);
  const [rejectLoading, setRejectLoading] = useState(false);

  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [bpes, setBpe] = useState({});
  useEffect(() => {
    const requestPermissions = async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission required",
          "Notification permissions are needed to send notifications."
        );
      }
    };
    requestPermissions();
  }, []);
  const rejectBpeDetails = async () => {
  
    setRejectLoading(true);
  let updatedBpe = { ...bpe };

  if (updatedBpe.currentFileQueueStatus === "Principal") {
    updatedBpe.isMakerCompleted = false;
    updatedBpe.isChecker1Completed = false;
    updatedBpe.isChecker2Completed = false;
    updatedBpe.isChecker3Completed = false;
    updatedBpe.isChecker4Completed = false;
    
    updatedBpe.currentFileQueueStatus = updatedBpe.makerOrHodFlag === 2 ? "HOD" : "Maker";
  
    updatedBpe.checker1 = "";
    updatedBpe.checker2 = "";
    updatedBpe.checker3 = "";
    updatedBpe.checker4 = "";
}
  
  setBpe(updatedBpe);
  const Data = {
        refNo: updatedBpe.refNo,
        collegeType:updatedBpe.collegeType,
        dOTEReference:updatedBpe.doteReference,
        relievingOrderNo: updatedBpe.relievingOrderNo,
        formDate: updatedBpe.formDate,
        lrNo:updatedBpe.lrNo,
        examStartDate:updatedBpe.examStartDate,
        examEndDate:updatedBpe.examEndDate,
        noOfDays: Number(updatedBpe.noOfDays),
        appointedAs:updatedBpe.appointedAs,
        appointedOthers :updatedBpe.appointedOthers,
        nameOfThePractical:updatedBpe.nameOfThePractical,
        examSession:updatedBpe.examSession,
        examinersInfo:updatedBpe.examinersInfo,
        maker: updatedBpe.maker,
        checker1: updatedBpe.checker1,
        checker2: updatedBpe.checker2,
        checker3: updatedBpe.checker3,
        checker4: updatedBpe.checker4,
        isMakerCompleted: updatedBpe.isMakerCompleted,
        isMakerCompleted: updatedBpe.isMakerCompleted,
        isChecker3Completed: updatedBpe.isChecker3Completed,
        isChecker4Completed: updatedBpe.isChecker4Completed,
        makerStatus:updatedBpe.makerStatus,
        checker1Status: updatedBpe.checker1Status,
        checker2Status: updatedBpe.checker2Status,
        checker3Status: updatedBpe.checker3Status,
        checker4Status: updatedBpe.checker4Status,
        currentFileQueueStatus:updatedBpe.currentFileQueueStatus,
        note: updatedBpe.note,
        Photo:"",
        relievingOrderIssuedon:updatedBpe.relievingOrderIssuedon,
        makerOrHodFlag:updatedBpe.makerOrHodFlag,
        programmeName:updatedBpe.programmeName,
        CreatedBy: LoginFacultyName,
    CreatedDate: new Date(),
    ModifiedBy: LoginFacultyName,
    ModifiedDate: new Date(),

};
      try {
        let res;
        
          res = await updateBpeReq(Data);
          
        
    
       
        
    
          Alert.alert(
            "Success",
           
              "Bpe Rejected!",
            [
              {
                text: "OK",
                onPress: () => {
                  navigation.navigate("Bpe");
                },
              },
            ]
          );
        
      } catch (error) {
       
        setLoginErrMsg(
          error.errorMsg ||
          error.message ||
          "Failed to reject the bpe Please try again."
        );
      } finally {
        setApproveLoading(false);
        
      }

};
   const handleSavePress = async (data) => {
   
    
      setLoginErrMsg("");
      setLoginLoading(true);
      let updatedBpe = { ...bpe }; 
      if (updatedBpe.currentFileQueueStatus === "Principal" && updatedBpe.isChecker3Completed === true) {
        updatedBpe.isChecker4Completed = true;
        updatedBpe.checker4Status = "Approved";
        updatedBpe.currentFileQueueStatus = "Approved";
        updatedBpe.checker4 = LoginFacultyName;

      } 
          
      // Update the bpe state before using it in Data
      setBpe(updatedBpe); 
      const Data = {
        
        refNo: updatedBpe.refNo,
        collegeType:updatedBpe.collegeType,
        dOTEReference:updatedBpe.doteReference,
        relievingOrderNo: updatedBpe.relievingOrderNo,
        formDate: updatedBpe.formDate,
        lrNo:updatedBpe.lrNo,
        examStartDate:updatedBpe.examStartDate,
        examEndDate:updatedBpe.examEndDate,
        noOfDays: Number(updatedBpe.noOfDays),
        appointedAs:updatedBpe.appointedAs,
        appointedOthers :updatedBpe.appointedOthers,
        nameOfThePractical:updatedBpe.nameOfThePractical,
        examSession:updatedBpe.examSession,
        examinersInfo:updatedBpe.examinersInfo,
        maker: updatedBpe.maker,
        checker1: updatedBpe.checker1,
        checker2: updatedBpe.checker2,
        checker3: updatedBpe.checker3,
        checker4: updatedBpe.checker4,
        isMakerCompleted: updatedBpe.isMakerCompleted,
        isMakerCompleted: updatedBpe.isMakerCompleted,
        isChecker3Completed: updatedBpe.isChecker3Completed,
        isChecker4Completed: updatedBpe.isChecker4Completed,
        makerStatus:updatedBpe.makerStatus,
        checker1Status: updatedBpe.checker1Status,
        checker2Status: updatedBpe.checker2Status,
        checker3Status: updatedBpe.checker3Status,
        checker4Status: updatedBpe.checker4Status,
        currentFileQueueStatus:updatedBpe.currentFileQueueStatus,
        note: updatedBpe.note,
        Photo:"",
        relievingOrderIssuedon:updatedBpe.relievingOrderIssuedon,
        makerOrHodFlag:updatedBpe.makerOrHodFlag,
        programmeName:updatedBpe.programmeName,
        CreatedBy: LoginFacultyName,
    CreatedDate: new Date(),
    ModifiedBy: LoginFacultyName,
    ModifiedDate: new Date(),


       
      };
          try {
            let res;
            
              res = await updateBpeReq(Data);
            
        
           
            
        
              Alert.alert(
                "Success",
               
                  "Bpe updated successfully!",
                [
                  {
                    text: "OK",
                    onPress: () => {
                      navigation.navigate("Bpe");
                  },
                },
                ]
              );
            
          } catch (error) {
            
            setLoginErrMsg(
              error.errorMsg ||
              error.message ||
              "Failed to save/update Bpe. Please try again."
            );
          } finally {
            setApproveLoading(false);
          }
        };
      Notifications.setNotificationHandler({
                handleNotification: async () => ({
                  shouldShowAlert: true,
                  shouldPlaySound: false,
                  shouldSetBadge: false,
                }),
              });
  // Filter out empty values
 // const filteredChiefGuests = chiefGuests.filter(guest => guest);
  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.backgroundcard}>
      <View style={styles.detailscard}>
      <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Form Date</Text>
          <Text style={styles.overviewText}>{formdate}</Text>
        </View>
       

        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>DOTE Reference</Text>
          <Text style={styles.overviewText}>{bpe.doteReference}</Text>
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Note</Text>
          <Text style={styles.overviewText}>{bpe.note}</Text>
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Exam Session</Text>
          <Text style={styles.overviewText}>{bpe.examSession}</Text>
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Duration in Day(s)</Text>
          <Text style={styles.overviewText}>{bpe.noOfDays}</Text>
        </View>
        

        
        <View style={styles.buttonContainer}>
              
              {bpe.currentFileQueueStatus != "Approved" && (
                              <TouchableOpacity
                              style={styles.button}
                              onPress={handleSavePress}
                              disabled={approveLoading}
                        
                            >
                               {approveLoading ? (
                              <ActivityIndicator color="#fff" />
                              ) : (
                     <Text style={styles.buttonText}>Approve</Text>
                          )}
                        </TouchableOpacity>
                )}
                                                  
                        {bpe.currentFileQueueStatus != "Approved" && (
                        <TouchableOpacity
                          style={styles.rejectButton}
                          onPress={rejectBpeDetails}
                          disabled={rejectLoading}
                        >
                          {rejectLoading ? (
                            <ActivityIndicator color="#fff" />
                          ) : (
                            <Text style={styles.buttonText}>Reject</Text>
                          )}
                        </TouchableOpacity>
                          )}
                        
                        </View>
                              {!!loginErrMsg && <Text style={styles.errorText}>{loginErrMsg}</Text>}
                        </View>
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
  }, button: {
    flex: 1,
    backgroundColor: "#7292CF",
    padding: 12,
    marginHorizontal: 5,
    borderRadius: 8,
    alignItems: "center",
  },
  rejectButton:{
   
      flex: 1,
      backgroundColor: "red",
      padding: 12,
      marginHorizontal: 5,
      borderRadius: 8,
      alignItems: "center",
    
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  buttonContainer: {
    //marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },
  downloadButton: {
    backgroundColor: "#7292CF",
    padding: 10,
    borderRadius: 5,
    width: "45%",
    alignItems: "center",
    flexDirection: "row",

    justifyContent: "center",
  },
 /* rejectButton: {
    backgroundColor: "red",
    padding: 10,
    borderRadius: 5,
    width: "45%",
    alignItems: "center",
    flexDirection: "row",

    justifyContent: "center",
  },*/
  downloadButtonText: {
    color: "#FFF",
    fontWeight: "bold",
  },
  /* headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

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
  detailscard: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    margin: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  detailsheader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  detailstitle: {
    fontSize: 18,
    fontWeight: "bold",
  },

  infoContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 15,
  },
  infoText: {
    fontSize: 14,
    color: "gray",
    marginLeft: 5,
  },
  detailsContainer: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 14,
    //fontWeight: '600',
    color: "black",
    marginBottom: 4,
    fontWeight: "bold",
  },
  overviewText: {
    fontSize: 14,
    color: "gray",
    marginBottom: 8,
  },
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
  errorText: {
    color: "red",
    marginBottom: 20,
    fontSize: 18,
    textAlign: "center",
  },
 /* required: {
    color: "red",
    // width:20
  },*/
});

export default DetailsScreen;
