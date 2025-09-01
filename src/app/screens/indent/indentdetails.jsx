// DetailsScreen.js
import { useNavigation, useRoute } from "@react-navigation/native";
import dayjs from "dayjs";
import React, { useState, useEffect } from "react";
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
import {updateIndentReq} from "../../../api/indent/indent";
import * as Notifications from "expo-notifications";
import { authAxios, publicAxios } from "../../../api/config";
import { ApiKey } from "../../../api/endpoint";
import * as FileSystem from "expo-file-system";
const DetailsScreen = () => {
  const route = useRoute();
  const { feedback,LoginFacultyName } = route.params;
  const IndentformDate = dayjs(feedback.formDate).format("DD-MMM-YYYY");
  const navigation = useNavigation();
 const [loginLoading, setLoginLoading] = useState(false);
  const [loginErrMsg, setLoginErrMsg] = useState("");
 const [refNo, setrefNo] = useState();
 const [referenceNo, setReferenceNo] = useState();
 const [nameOfTheProgramme, setNameOfTheProgramme] = useState("");
 const [nameOfTheLaboratory, setNameOfTheLaboratory] = useState("");
 const [purpose, setPurpose] = useState("");
 const [listOfRecommendedSupplier1, setListOfRecommendedSupplier1] = useState("");
 const [listOfRecommendedSupplier2, setListOfRecommendedSupplier2] = useState("");
 const [listOfRecommendedSupplier3, setListOfRecommendedSupplier3] = useState("");
 const [listOfRecommendedSupplier4, setListOfRecommendedSupplier4] = useState("");
 const [BudgetAmt, setBudgetAmt] = useState(0);
 const [headOfAccount, setHeadOfTheAccount] = useState("");
 const [collegeType, setcollegeType] = useState("");
 const [formDate, setformDate] = useState("");
 const [datevalidation, setdatevalidation] = useState(true);
 const [validation, setvalidation] = useState(true);
 const [FieldValid, setFieldValid] = useState(false);
 const [OfficeValid, setOfficeValid] = useState(true);
 const [QuotationValid, setQuotationValid] = useState(false);
 const [DisableValid, setDisableValid] = useState(false);
 const [selectedFile, setselectedFile] = useState("");
 const [file, setFile] = useState();
 const [filesList, setfilesList] = useState([]);
 const [fileName, setFileName] = useState();
 const [nature, setNature] = useState("Recurring");
 const [requirement, setRequirement] = useState("Immediate");
 const [productInfo, setproductInfo] = useState("");
 const [NameOfTheProgrammeAided, setNameOfTheProgrammeAided] = useState("");
 const [HeadOfAccountAided, setHeadOfAccountAided] = useState("");
 const [NameOfTheProgrammess, setNameOfTheProgrammess] = useState("");
 const [HeadOfAccountss, setHeadOfAccountss] = useState("");
 const [NameOfTheProject,setNameOfTheProject]=useState("");
 const [BudgetAided, setBudgetAided] = useState("");
 const [Budgetss, setBudgetss] = useState("");
 //const [TotalCost, setTotalCost] = useState(0);
 //const [fileName, setFileName] = useState();
 // const [CreatedDate, setCreate] = useState("");
 // const [ModifiedBy, setCompanyAddr] = useState("");
 // const [ModifiedDate, setCurrentWorkLocation] = useState("");
 const [errorMsg, seterrorMsg] = useState("");
 const [validate, setvalidate] = useState(false);
 const [GridValid, setGridValid] = useState(true);
 const [sNo, setSNo] = useState("");
 const [descriptionofItems, setDescriptionofItems] = useState("");
 const [costPerUnit, setcostPerUnit] = useState("");
 const [qtyRequired, setQtyRequired] = useState("");
 const [totalBudget, setTotalBudget] = useState("");
 const [budget, setBudget] = useState("");
 const [units, setUnits] = useState("");
//const [RejectLoading, setRejectLoading] = useState(false);
 const [cumulativeExpenses, setCumulativeExpenses] = useState("");
 const [DeparmentList, setDeparmentList] = useState([]);
 const [LabList, setLabList] = useState([]);
 const [HeadList, setHeadList] = useState([]);
 const [LabListUpdated, setLabListUpdated] = useState([]);
 const [HeadListUpdated, setHeadListUpdated] = useState([]);
 const [FacultyName, setFacultyName] = useState("");
 const [note, setNote] = useState("");
 const [feedbacks, setFeedback] = useState({});

 const [loading, setLoading] = useState(); // Set loading to true initially
  const [progress, setProgress] = useState(0); // State to manage progress
  const [approveLoading, setApproveLoading] = useState(false);
  const [rejectLoading, setRejectLoading] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);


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
 const rejectIndentDetails = async () => {
  
 
  setRejectLoading(true);
  let updatedFeedback = { ...feedback };

  if (updatedFeedback.currentFileQueueStatus === "Principal") {
    updatedFeedback.isMakerCompleted = false;
    updatedFeedback.isChecker1Completed = false;
    updatedFeedback.isChecker2Completed = false;
    updatedFeedback.isChecker3Completed = false;
    updatedFeedback.isChecker4Completed = false;
    
    updatedFeedback.currentFileQueueStatus = updatedFeedback.makerOrHodFlag === 2 ? "HOD" : "Maker";
  
    updatedFeedback.checker1 = "";
    updatedFeedback.checker2 = "";
    updatedFeedback.checker3 = "";
    updatedFeedback.checker4 = "";
  }
  else if(updatedFeedback.currentFileQueueStatus ==="Quotation Submitted")
  {
    updatedFeedback.currentFileQueueStatus = "Waiting for Quotation";
    updatedFeedback.principalFlag = 1;
  }

  

  // Update state before calling updateIndentDetails
  setFeedback(updatedFeedback);
  
  const Data = {
    refNo: updatedFeedback.refNo,
    referenceNo: updatedFeedback.referenceNo,
    nameOfTheProgramme: Number(updatedFeedback.nameOfTheProgramme),
    nameOfTheLaboratory: Number(updatedFeedback.nameOfTheLaboratory),
    purpose: updatedFeedback.purpose,
    headOfAccount: Number(updatedFeedback.headOfAccount),
    formDate: updatedFeedback.formDate,
    note: updatedFeedback.note,
    collegeType: updatedFeedback.collegeType,
    FacultyName: updatedFeedback.facultyName,
    NameOfTheProject: updatedFeedback.NameOfTheProject,

    isMakerCompleted: updatedFeedback.isMakerCompleted,
    isChecker1Completed: updatedFeedback.isChecker1Completed,
    isChecker2Completed: updatedFeedback.isChecker2Completed,
    isChecker3Completed: updatedFeedback.isChecker3Completed,
    isChecker4Completed: updatedFeedback.isChecker4Completed,
    makerStatus: updatedFeedback.makerStatus,
    checker1Status: updatedFeedback.checker1Status,
    checker2Status: updatedFeedback.checker2Status,
    checker3Status: updatedFeedback.checker3Status,
    checker4Status: updatedFeedback.checker4Status,
    currentFileQueueStatus: updatedFeedback.currentFileQueueStatus, // Now correctly updated
    checker1: updatedFeedback.checker1,
    checker2: updatedFeedback.checker2,
    checker3: updatedFeedback.checker3,
    checker4: updatedFeedback.checker4,
    principalFlag: Number(updatedFeedback.principalFlag),
    makerOrHodFlag: Number(updatedFeedback.makerOrHodFlag),
    nature: updatedFeedback.nature,
    requirement: updatedFeedback.requirement,
    productInfo: JSON.stringify(updatedFeedback.productInfo),
    maker: updatedFeedback.maker,
    listOfRecommendedSupplier1: updatedFeedback.listOfRecommendedSupplier1,
    listOfRecommendedSupplier2: updatedFeedback.listOfRecommendedSupplier2,
    listOfRecommendedSupplier3: updatedFeedback.listOfRecommendedSupplier3,
    listOfRecommendedSupplier4: updatedFeedback.listOfRecommendedSupplier4,
    CreatedBy: LoginFacultyName,
    CreatedDate: new Date(),
    ModifiedBy: LoginFacultyName,
    ModifiedDate: new Date(),
  };
      try {
        let res;
        
          res = await updateIndentReq(Data);
        
    
       
        
    
          Alert.alert(
            "Success",
           
              "Indent Rejected!",
            [
              {
                text: "OK",
                onPress: () => {
                  navigation.navigate("Indent");
                },
              },
            ]
          );
        
      } catch (error) {
        setLoginErrMsg(
          error.errorMsg ||
          error.message ||
          "Failed to reject the indent Please try again."
        );
      } finally {
        setRejectLoading(false);
      }

};
   const handleSavePress = async (data) => {
    
    
      setLoginErrMsg("");
      setApproveLoading(true);
    
     
    
      
      // Create a copy of feedback
      let updatedFeedback = { ...feedback }; 
  if (updatedFeedback.currentFileQueueStatus === "Principal" && updatedFeedback.isChecker3Completed === true) {
    updatedFeedback.isChecker4Completed = true;
    updatedFeedback.checker4Status = "Approved";
    updatedFeedback.currentFileQueueStatus = "Waiting for Quotation";
    updatedFeedback.checker4 = LoginFacultyName;
    updatedFeedback.principalFlag = (updatedFeedback.principalFlag || 0) + 1;
  } else if (updatedFeedback.currentFileQueueStatus === "Quotation Submitted"&& updatedFeedback.principalFlag === 2 ) {
    updatedFeedback.principalFlag = 3;
    updatedFeedback.currentFileQueueStatus = "Quotation Approved";
  }
      
  // Update the feedback state before using it in Data
  setFeedback(updatedFeedback); 
  const Data = {
    refNo: updatedFeedback.refNo,
    referenceNo: updatedFeedback.referenceNo,
    nameOfTheProgramme: Number(updatedFeedback.nameOfTheProgramme),
    nameOfTheLaboratory: Number(updatedFeedback.nameOfTheLaboratory),
    purpose: updatedFeedback.purpose,
    headOfAccount: Number(updatedFeedback.headOfAccount),
    formDate: updatedFeedback.formDate,
    note: updatedFeedback.note,
    collegeType: updatedFeedback.collegeType,
    FacultyName: updatedFeedback.facultyName,
    NameOfTheProject: updatedFeedback.NameOfTheProject,

    isMakerCompleted: updatedFeedback.isMakerCompleted,
    isChecker1Completed: updatedFeedback.isChecker1Completed,
    isChecker2Completed: updatedFeedback.isChecker2Completed,
    isChecker3Completed: updatedFeedback.isChecker3Completed,
    isChecker4Completed: updatedFeedback.isChecker4Completed,
    makerStatus: updatedFeedback.makerStatus,
    checker1Status: updatedFeedback.checker1Status,
    checker2Status: updatedFeedback.checker2Status,
    checker3Status: updatedFeedback.checker3Status,
    checker4Status: updatedFeedback.checker4Status,
    currentFileQueueStatus: updatedFeedback.currentFileQueueStatus, // Now correctly updated
    checker1: updatedFeedback.checker1,
    checker2: updatedFeedback.checker2,
    checker3: updatedFeedback.checker3,
    checker4: updatedFeedback.checker4,
    principalFlag: Number(updatedFeedback.principalFlag),
    makerOrHodFlag: Number(updatedFeedback.makerOrHodFlag),
    nature: updatedFeedback.nature,
    requirement: updatedFeedback.requirement,
    productInfo: JSON.stringify(updatedFeedback.productInfo),
    maker: updatedFeedback.maker,
    listOfRecommendedSupplier1: updatedFeedback.listOfRecommendedSupplier1,
    listOfRecommendedSupplier2: updatedFeedback.listOfRecommendedSupplier2,
    listOfRecommendedSupplier3: updatedFeedback.listOfRecommendedSupplier3,
    listOfRecommendedSupplier4: updatedFeedback.listOfRecommendedSupplier4,
    CreatedBy: LoginFacultyName,
    CreatedDate: new Date(),
    ModifiedBy: LoginFacultyName,
    ModifiedDate: new Date(),
  };
      try {
        let res;
        
          res = await updateIndentReq(Data);
        
    
       
        
    
          Alert.alert(
            "Success",
           
              "Indent updated successfully!",
            [
              {
                text: "OK",
                onPress: () => {
                  navigation.navigate("Indent");
                },
              },
            ]
          );
        
      } catch (error) {
        setLoginErrMsg(
          error.errorMsg ||
          error.message ||
          "Failed to save/update Indent. Please try again."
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
    const handleDownload = async (id,flag) => {
      debugger;
      const uri = `http://103.62.146.210:81/api/SearchAndReplaceQuatationForm?id=${id}&flag=${flag}`; // Construct the URI from the API key
  
      try {
        debugger;
        setDownloadLoading(true);
        const response = await publicAxios.get(uri, { responseType: "blob" });
  
  console.log(response,"response");
        // Check if the response is okay
        if (response.status !== 200) {
          
          throw new Error(`Error fetching file: ${response.status}`);
        }
        // Log the download result
        // console.log(response, "result");
        const fileName="Report.pdf"
        await Notifications.scheduleNotificationAsync({
          content: {
            title: "Download Started",
            body: `${fileName}`,
          },
          trigger: null,
        });
        const result = await FileSystem.downloadAsync(
          uri,
          FileSystem.documentDirectory + fileName, // Save location
          {
            headers: {
              Accept: "application/json, text/plain, */*", // No auth needed
            },
          }
        );
    
        // Determine content type
        const contentType =
          result.headers["content-type"] || result.headers["Content-Type"];
        const mimeType = contentType || "application/pdf"; // Default to PDF if unknown
    
        // Notify user of successful download
        await Notifications.scheduleNotificationAsync({
          content: {
            title: "Download Complete",
            body: `${fileName} has been downloaded successfully.`,
          },
          trigger: null,
        });
        // Save the downloaded file
        await saveFile(result.uri, fileName, mimeType);
        Alert.alert(
          "Download Complete",
          `${"Report.pdf"} has been downloaded and saved successfully.`
        );
      } catch (error) {
        console.log("Error downloading file:", error);
        const errorMessage =
    error.response?.data?.message || // API-specific error message
    error.message || // Generic error message
    "An unexpected error occurred. Please try again.";

     setLoginErrMsg(errorMessage);
      } finally {
        setDownloadLoading(false);
      }
    };
    async function saveFile(uri, filename, mimetype) {
      
      if (Platform.OS === "android") {
        const permissions =
          await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();
  
        if (permissions.granted) {
          const base64 = await FileSystem.readAsStringAsync(uri, {
            encoding: FileSystem.EncodingType.Base64,
          });
  
          await FileSystem.StorageAccessFramework.createFileAsync(
            permissions.directoryUri,
            filename,
            mimetype
          )
            .then(async (uri) => {
              await FileSystem.writeAsStringAsync(uri, base64, {
                encoding: FileSystem.EncodingType.Base64,
              });
            })
            .catch((e) => console.log(e, "catch"));
        } else {
          shareAsync(uri);
        }
      } else {
        shareAsync(uri);
      }
    }
  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.backgroundcard}>
          <View style={styles.detailscard}>
            <View style={styles.detailsContainer}>
              <Text style={styles.sectionTitle}>CollegeType</Text>
              <Text style={styles.overviewText}>{feedback.collegeType}</Text>
            </View>
            <View style={styles.detailsContainer}>
              <Text style={styles.sectionTitle}>Requirement</Text>
              <Text style={styles.overviewText}>{feedback.requirement}</Text>
            </View>
            <View style={styles.detailsContainer}>
              <Text style={styles.sectionTitle}>Nature</Text>
              <Text style={styles.overviewText}>{feedback.nature}</Text>
            </View>

            <View style={styles.detailsContainer}>
              <Text style={styles.sectionTitle}>Indent Request Form Date</Text>
              <Text style={styles.overviewText}>{IndentformDate}</Text>
            </View>

            <View style={styles.detailsContainer}>
              <Text style={styles.sectionTitle}>Name of the Programme</Text>
              <Text style={styles.overviewText}>{feedback.departmentName}</Text>
            </View>
            <View style={styles.detailsContainer}>
              <Text style={styles.sectionTitle}>Name of the Laboratory</Text>
              <Text style={styles.overviewText}>{feedback.labName}</Text>
            </View>
            <View style={styles.detailsContainer}>
              <Text style={styles.sectionTitle}>Head of the Account</Text>
              <Text style={styles.overviewText}>{feedback.headName}</Text>
            </View>
            <View style={styles.detailsContainer}>
              <Text style={styles.sectionTitle}>Purpose</Text>
              <Text style={styles.overviewText}>{feedback.purpose}</Text>
            </View>
            <View style={styles.detailsContainer}>
              <Text style={styles.sectionTitle}>Name of the Project</Text>
              <Text style={styles.overviewText}>
                {feedback.nameOfTheProject}
              </Text>
            </View>
            <View style={styles.detailsContainer}>
              <Text style={styles.sectionTitle}>
                Faculty Name/Electrical Engineer/Civil Engineer
              </Text>
              <Text style={styles.overviewText}>{feedback.facultyName}</Text>
            </View>
            {/*<View style={styles.infoContainer}>
          <Icon name="calendar-today" size={14} color="gray" />
          <Text style={styles.infoText}>{feedbackDate}</Text>
        </View>*/}
            <View style={styles.buttonContainer}>
              
            {feedback.currentFileQueueStatus != "Quotation Approved" && (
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
            {feedback.currentFileQueueStatus != "Quotation Approved" && (
          <TouchableOpacity
            style={styles.rejectButton}
            onPress={rejectIndentDetails}
            disabled={rejectLoading}
          >
            {rejectLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Reject</Text>
            )}
          </TouchableOpacity>
            )}
          
          {feedback.currentFileQueueStatus === "Quotation Submitted" && (
          <TouchableOpacity
            style={styles.button}
            onPress={() =>handleDownload(feedback.refNo,feedback.principalFlag)}
            disabled={downloadLoading}
          >
            {downloadLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Download</Text>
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
  /*rejectButton: {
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
