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
import {updateOdpReq} from "../../../api/odpapi/odp";
import * as Notifications from "expo-notifications";
import { authAxios, publicAxios } from "../../../api/config";
import { ApiKey } from "../../../api/endpoint";
import * as FileSystem from "expo-file-system";
const DetailsScreen = () => {
  const route = useRoute();
  const { odp,LoginFacultyName  } = route.params;
  console.log(LoginFacultyName,"LoginFacultyName");
  const fromdate = dayjs(odp.fromDate).format("DD-MMM-YYYY");
  const todate = dayjs(odp.toDate).format("DD-MMM-YYYY");
  const examsession=dayjs(odp.examSession).format("MMM-YYYY");
  const formdate = dayjs(odp.formDate).format("DD-MMM-YYYY");
  const navigation = useNavigation();
  const [loginLoading, setLoginLoading] = useState(false);
    const [loginErrMsg, setLoginErrMsg] = useState("");
    const [odps, setOdp] = useState({});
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
      const rejectOdpDetails = async () => {
          
          setLoginLoading(true);
        let updatedOdp = { ...odp };
      
        if (updatedOdp.currentFileQueueStatus === "Principal") {
          updatedOdp.isMakerCompleted = false;
          updatedOdp.isChecker1Completed = false;
          updatedOdp.isChecker2Completed = false;
         
          
          updatedOdp.currentFileQueueStatus = "Office Establishment";
          updatedOdp.checker1 = " ";
          updatedOdp.checker2 = "";
          updatedOdp.checker2Status = "Rejected";
        }
        
        setOdp(updatedOdp);
        const Data = {
              refNo: updatedOdp.refNo,
              formDate: updatedOdp.formDate,
              collegeType:updatedOdp.collegeType,
              programmeName:updatedOdp,programmeName,
              examSession:updatedOdp.examSession,
              dOTEType:updatedOdp.dOTEType,
              doteReference:updatedOdp.doteReference,
              examinersInfo: rowData.length>0 ? JSON.stringify(rowData) :JSON.stringify( rowDatavaluation),
              noOfDays: Number(updatedOdp.noOfDays),
              fromDate:updatedOdp.fromDate,
              toDate:updatedOdp.toDate,
              discriptionOfOthers:updatedOdp.discriptionOfOthers,
              nameoOfExam:updatedOdp.nameoOfExam,
              note:updatedOdp.note,
              photo: "",
              maker:updatedOdp.maker,
              checker1:updatedOdp.checker1,
              checker2:updatedOdp.checker2,
              isMakerCompleted:updatedOdp.isMakerCompleted,
              isChecker1Completed:updatedOdp.isChecker1Completed,
              isChecker2Completed:updatedOdp.isChecker2Completed,
              makerStatus:updatedOdp.makerStatus,
              checker1Status:updatedOdp.checker1Status,
              checker2Status:updatedOdp.checker2Status,
              currentFileQueueStatus:updatedOdp.currentFileQueueStatus,
              ReleivingOrderNo:updatedOdp.ReleivingOrderNo,     
              maker:updatedOdp.maker,
              CreatedBy: LoginFacultyName,
              CreatedDate: new Date(),
              ModifiedBy: LoginFacultyName,
              ModifiedDate: new Date(),
      
      };
            try {
              let res;
              
                res = await updateOdpReq(Data);
          
                Alert.alert(
                  "Success",
                 
                    "Odp Rejected!",
                  [
                    {
                      text: "OK",
                      onPress: () => {
                        navigation.navigate("Odp");
                      },
                    },
                  ]
                );
              
            } catch (error) {
              setLoginErrMsg(
                error.errorMsg ||
                error.message ||
                "Failed to reject the odp Please try again."
              );
            } finally {
              setRejectLoading(false);
            }
      
      };
      const handleSavePress = async (data) => {
        
        
          setLoginErrMsg("");
          setLoginLoading(true);
          let updatedOdp = { ...odp }; 
          if (updatedOdp.currentFileQueueStatus === "Principal" && updatedOdp.isChecker1Completed === true) {
            updatedOdp.isChecker2Completed = true;
            updatedOdp.checker2Status = "Approved";
            updatedOdp.currentFileQueueStatus = "Approved";
            updatedOdp.checker2 = JSON.parse(localStorage.getItem("user")).facultyName;
          }
          // Update the odp state before using it in Data
          setOdp(updatedOdp); 
          const Data = {
            refNo: updatedOdp.refNo,
              formDate: updatedOdp.formDate,
              collegeType:updatedOdp.collegeType,
              programmeName:updatedOdp,programmeName,
              examSession:updatedOdp.examSession,
              dOTEType:updatedOdp.dOTEType,
              doteReference:updatedOdp.doteReference,
              examinersInfo: rowData.length>0 ? JSON.stringify(rowData) :JSON.stringify( rowDatavaluation),
              noOfDays: Number(updatedOdp.noOfDays),
              fromDate:updatedOdp.fromDate,
              toDate:updatedOdp.toDate,
              discriptionOfOthers:updatedOdp.discriptionOfOthers,
              nameoOfExam:updatedOdp.nameoOfExam,
              note:updatedOdp.note,
              photo: "",
              maker:updatedOdp.maker,
              checker1:updatedOdp.checker1,
              checker2:updatedOdp.checker2,
              isMakerCompleted:updatedOdp.isMakerCompleted,
              isChecker1Completed:updatedOdp.isChecker1Completed,
              isChecker2Completed:updatedOdp.isChecker2Completed,
              makerStatus:updatedOdp.makerStatus,
              checker1Status:updatedOdp.checker1Status,
              checker2Status:updatedOdp.checker2Status,
              currentFileQueueStatus:updatedOdp.currentFileQueueStatus,
              ReleivingOrderNo:updatedOdp.ReleivingOrderNo,     
              maker:updatedOdp.maker,
              CreatedBy: LoginFacultyName,
              CreatedDate: new Date(),
              ModifiedBy: LoginFacultyName,
              ModifiedDate: new Date(),
            };
                      try {
                        let res;
                        
                          res = await updateOdpReq(Data);
                          Alert.alert(
                            "Success",
                           
                              "Odp updated successfully!",
                            [
                              {
                                text: "OK",
                                onPress: () => {
                                  navigation.navigate("Odp");
                              },
                            },
                            ]
                          );
                        
                      } catch (error) {
                        setLoginErrMsg(
                          error.errorMsg ||
                          error.message ||
                          "Failed to save/update Odp. Please try again."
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
                    
  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.backgroundcard}>
      <View style={styles.detailscard}>
      <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>ODP Request Form Date</Text>
          <Text style={styles.overviewText}>{formdate}</Text>
        </View>
        

        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>DOTE Exam Type</Text>
          <Text style={styles.overviewText}>{odp.doteType}</Text>
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Exam Session</Text>
          <Text style={styles.overviewText}>{examsession}</Text>
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Programme Name</Text>
          <Text style={styles.overviewText}>{odp.departmentName}</Text>
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>From Date</Text>
          <Text style={styles.overviewText}>{fromdate}</Text>
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>To Date</Text>
          <Text style={styles.overviewText}>{todate}</Text>
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>DOTE Reference</Text>
          <Text style={styles.overviewText}>{odp.doteReference}</Text>
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Duration in Day(s)</Text>
          <Text style={styles.overviewText}>{odp.noOfDays}</Text>
        </View>
        
        
        
        
        <View style={styles.buttonContainer}>
                     {odp.currentFileQueueStatus != "Approved" && (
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
                                           
                 {odp.currentFileQueueStatus != "Approved" && (
                 <TouchableOpacity
                   style={styles.rejectButton}
                   onPress={rejectOdpDetails}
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
       