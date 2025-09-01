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
import {updateFdpReq} from "../../../api/fdpapi/fdp";
import * as Notifications from "expo-notifications";
import { authAxios, publicAxios } from "../../../api/config";
import { ApiKey } from "../../../api/endpoint";
import * as FileSystem from "expo-file-system";

const DetailsScreen = () => {
  const route = useRoute();
  const { fdp,LoginFacultyName  } = route.params;
  console.log(LoginFacultyName,"LoginFacultyName");
  const formdate = dayjs(fdp.formDate).format("DD-MMM-YYYY");
  const navigation = useNavigation();
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [fdps, setFdp] = useState({});
  //const [RejectLoading, setRejectLoading] = useState(false);
   const [approveLoading, setApproveLoading] = useState(false);
  const [rejectLoading, setRejectLoading] = useState(false);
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
  const rejectFdpDetails = async () => {
    
    setRejectLoading(true);
  let updatedFdp = { ...fdp };

  if (updatedFdp.currentFileQueueStatus === "Principal") {
    updatedFdp.isMakerCompleted = false;
    updatedFdp.isChecker1Completed = false;
    updatedFdp.isChecker2Completed = false;
    updatedFdp.isChecker3Completed = false;
    updatedFdp.isChecker4Completed = false;
    
    updatedFdp.currentFileQueueStatus = updatedFdp.makerOrHodFlag === 2 ? "HOD" : "Maker";
  
    updatedFdp.checker1 = "";
    updatedFdp.checker2 = "";
    updatedFdp.checker3 = "";
    updatedFdp.checker4 = "Rejected";
  }
  
  setFdp(updatedFdp);
  const Data = {
    refNo: updatedFdp.refNo,
        relievingOrderIssuedon: updatedFdp.relievingOrderIssuedon,
        formDate: updatedFdp.formDate,
        departmentId:Number(updatedFdp.departmentId),    
        
      
        titleOfTheProgramme:updatedFdp.titleOfTheProgramme,
        startDate:updatedFdp.startDate,
        endDate:updatedFdp.endDate,
        noOfDaysAttended: Number(updatedFdp.noOfDaysAttended),
        conductedBy:updatedFdp.conductedBy,
        venue:updatedFdp.venue,
        typeOfProgramme:updatedFdp.typeOfProgramme,
        level:updatedFdp.level,
        headOfAccount: Number(updatedFdp.headOfAccount),
        Photo:"",
        levelOthers:updatedFdp.levelOthers,
        collegeType:updatedFdp.collegeType,
        FacultyName: updatedFdp.facultyName,
        programmeDetails: JSON.stringify(updatedFdp.programmeDetails),
        descriptionOfOthers:updatedFdp.descriptionOfOthers,
        submittedReleivingOrder:updatedFdp.submittedReleivingOrder,
        submittedCopyOfCertificate:updatedFdp.submittedCopyOfCertificate,
        taDaBroneBy:updatedFdp.taDaBroneBy,
        maker: updatedFdp.maker,
        checker1: updatedFdp.checker1,
        checker2: updatedFdp.checker2,
        checker3: updatedFdp.checker3,
        checker4: updatedFdp.checker4,
        isMakerCompleted: updatedFdp.isMakerCompleted,
        isChecker1Completed:updatedFdp.isChecker1Completed,
        isChecker2Completed:updatedFdp.isChecker2Completed,
        isChecker3Completed: updatedFdp.isChecker3Completed,
        isChecker4Completed: updatedFdp.isChecker4Completed,
        makerStatus:updatedFdp.makerStatus,
        makerOrHodFlag:updatedFdp.makerOrHodFlag,
        checker1Status: updatedFdp.checker1Status,
        checker2Status: updatedFdp.checker2Status,
        checker3Status: updatedFdp.checker3Status,
        checker4Status: updatedFdp.checker4Status,       
        note: updatedFdp.note,       
        currentFileQueueStatus:updatedFdp.currentFileQueueStatus,
        CreatedBy: LoginFacultyName,
        CreatedDate: new Date(),
        ModifiedBy: LoginFacultyName,
        ModifiedDate: new Date(),  

};
      try {
        let res;
        
          res = await updateFdpReq(Data);                                  
    
          Alert.alert(
            "Success",
           
              "Fdp Rejected!",
            [
              {
                text: "OK",
                onPress: () => {
                  navigation.navigate("Fdp");
                },
              },
            ]
          );
        
      } catch (error) {
        
        setLoginErrMsg(
          error.errorMsg ||
          error.message ||
          "Failed to reject the fdp Please try again."
        );
      } finally {
        setRejectLoading(false);
      }

};
   const handleSavePress = async (data) => {
    
    
      setLoginErrMsg("");
      setApproveLoading(true);
      let updatedFdp = { ...fdp }; 
      
      if (updatedFdp.currentFileQueueStatus === "Principal" && updatedFdp.isChecker3Completed === true) {
        updatedFdp.isChecker4Completed = true;
        updatedFdp.checker4Status = "Approved";
        updatedFdp.currentFileQueueStatus = "Approved! Feedback Pending";
        updatedFdp.checker4 = LoginFacultyName;  

      }
          
      // Update the fdp state before using it in Data
      setFdp(updatedFdp); 
      const Data = {
        refNo: updatedFdp.refNo,
        relievingOrderIssuedon: updatedFdp.relievingOrderIssuedon,
        formDate: updatedFdp.formDate,
        departmentId:Number(updatedFdp.departmentId),    
        
      
        titleOfTheProgramme:updatedFdp.titleOfTheProgramme,
        startDate:updatedFdp.startDate,
        endDate:updatedFdp.endDate,
        noOfDaysAttended: Number(updatedFdp.noOfDaysAttended),
        conductedBy:updatedFdp.conductedBy,
        venue:updatedFdp.venue,
        typeOfProgramme:updatedFdp.typeOfProgramme,
        level:updatedFdp.level,
        headOfAccount: Number(updatedFdp.headOfAccount),
        Photo:"",
        levelOthers:updatedFdp.levelOthers,
        collegeType:updatedFdp.collegeType,
        FacultyName: updatedFdp.facultyName,
        programmeDetails: JSON.stringify(updatedFdp.programmeDetails),
        descriptionOfOthers:updatedFdp.descriptionOfOthers,
        submittedReleivingOrder:updatedFdp.submittedReleivingOrder,
        submittedCopyOfCertificate:updatedFdp.submittedCopyOfCertificate,
        taDaBroneBy:updatedFdp.taDaBroneBy,
        maker: updatedFdp.maker,
        checker1: updatedFdp.checker1,
        checker2: updatedFdp.checker2,
        checker3: updatedFdp.checker3,
        checker4: updatedFdp.checker4,
        isMakerCompleted: updatedFdp.isMakerCompleted,
        isChecker1Completed:updatedFdp.isChecker1Completed,
        isChecker2Completed:updatedFdp.isChecker2Completed,
        isChecker3Completed: updatedFdp.isChecker3Completed,
        isChecker4Completed: updatedFdp.isChecker4Completed,
        makerStatus:updatedFdp.makerStatus,
        makerOrHodFlag:updatedFdp.makerOrHodFlag,
        checker1Status: updatedFdp.checker1Status,
        checker2Status: updatedFdp.checker2Status,
        checker3Status: updatedFdp.checker3Status,
        checker4Status: updatedFdp.checker4Status,       
        note: updatedFdp.note,       
        currentFileQueueStatus:updatedFdp.currentFileQueueStatus,
        CreatedBy: LoginFacultyName,
        CreatedDate: new Date(),
        ModifiedBy: LoginFacultyName,
        ModifiedDate: new Date(),                   
              
                                   

       
      };
          try {
            let res;
            
              res = await updateFdpReq(Data);
            
        
           
            
        
              Alert.alert(
                "Success",
               
                  "Fdp updated successfully!",
                [
                  {
                    text: "OK",
                    onPress: () => {
                      navigation.navigate("Fdp");
                  },
                },
                ]
              );
            
          } catch (error) {
            
            setLoginErrMsg(
              error.errorMsg ||
              error.message ||
              "Failed to save/update Fdp. Please try again."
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
          <Text style={styles.sectionTitle}>FDP Request Form Date</Text>
          <Text style={styles.overviewText}>{formdate}</Text>
        </View>

        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Title of the Programme</Text>
          <Text style={styles.overviewText}>{fdp.titleOfTheProgramme}</Text>
        </View>

        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Conducted By</Text>
          <Text style={styles.overviewText}>{fdp.conductedBy}</Text>
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Faculty Name</Text>
          <Text style={styles.overviewText}>{fdp.facultyName}</Text>
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Programme Name</Text>
          <Text style={styles.overviewText}>{fdp.departmentName}</Text>
        </View>
        
        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Head of the Account</Text>
          <Text style={styles.overviewText}>{fdp.collegeType}</Text>
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Venue</Text>
          <Text style={styles.overviewText}>{fdp.venue}</Text>
        </View>
        
        <View style={styles.buttonContainer}>
              {fdp.currentFileQueueStatus != "Approved" && (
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
                                    
          {fdp.currentFileQueueStatus != "Approved" && (
          <TouchableOpacity
            style={styles.rejectButton}
            onPress={rejectFdpDetails}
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
  },
  button: {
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
    justifyContent: "space-between",
    alignItems: "center",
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
