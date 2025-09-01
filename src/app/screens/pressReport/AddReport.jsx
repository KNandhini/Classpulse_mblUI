import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  Modal,
  StatusBar,
  StyleSheet,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { RadioButton } from "react-native-paper";
import dayjs from "dayjs";
import { useRoute, useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AntDesign } from "@expo/vector-icons";
import {
  updatePressRepReq,
  savePressRepReq,
} from "../../../api/pressrepapi/pressrep";
import { UploadFacultyStudentFile ,UploadFile} from "../../../api/assignmentapi/assignment";
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import { useActionSheet } from "@expo/react-native-action-sheet";
import customParseFormat from "dayjs/plugin/customParseFormat";
const AddReport = () => {
  dayjs.extend(customParseFormat);
  const route = useRoute();
  const navigation = useNavigation();
   const { showActionSheetWithOptions } = useActionSheet();
  const { PressReportData,files: initialFiles = [],Id,  } = route.params || {}; // Default to empty object if undefined
  console.log(PressReportData, "PressReportData");
  const [showDatePicker, setShowDatePicker] = useState(false);
  //const [DateOfPublished, setFormattedPublishDate] = useState(null);
  const [DateOfPublished, setFormattedPublishDate] = useState(new Date());
  const [NameOfNewspaper, setNewspaperName] = useState("");
  const [NewspaperEdition, setEdition] = useState("");
  const [NewspaperPage, setPage] = useState("");
  const [PressReportsType, setPressReportType] = useState("");
  const [LoginFacultyName, setloginFacultyName] = useState("");
  const [DescriptionOfAward, setDescriptionOfAward] = useState("");
  const [formattedDate, setFormattedDate] = useState("");
//const [files, setFiles] = useState([]);
  const [fileList, setfileList] = useState(PressReportData ? initialFiles : []);
  const [DescriptionOfEvent, setDescriptionOfEvent] = useState("");

  const [DescriptionOfFunction, setDescriptionOfFunction] = useState("");

  const [DescriptionOfOthers, setDescriptionOfOthers] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [reportTypeModalVisible, setReportTypeModalVisible] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedOption, setSelectedOption] = useState("Institution");
  const [InstitutionProgrammesOrCIICP, setInstitutionProgrammesOrCIICP] =
    useState("Institution");
  const reportTypes = [
    { label: "Function", value: "Function" },
    { label: "Event", value: "Event" },
    { label: "Award", value: "Award" },
    { label: "Others", value: "Others" },
  ];
  const [createdBy, setCreatedBy] = useState("");
  const [createdDate, setGivenDate] = useState(new Date());
  const [modifiedBy, setModifiedBy] = useState("");
  const [modifiedDate, setModifiedDate] = useState(new Date());
  const handleDateChange = (event, selectedDate) => {
    debugger;
    setShowDatePicker(false);
    if (selectedDate) {
      setFormattedPublishDate(selectedDate);
      setFormattedDate(dayjs(selectedDate).format("DD-MM-YYYY"));
      //setFormattedPublishDate(selectedDate);
     // const formattedDate = dayjs(selectedDate).format("YYYY-MM-DD");
     // setFormattedPublishDate(formattedDate);
    }
  };
  // 👇 Utility function to handle both MM/DD/YYYY and YYYY-MM-DD
const parseDate = (dateStr) => {
  debugger;

  if (!dateStr) return dayjs().format("DD-MM-YYYY"); // fallback: today

  // Try strict parse against multiple patterns
  let parsed = dayjs(dateStr, [
    "MM/DD/YYYY",  // 08/17/2025
    "M/D/YYYY",    // 8/7/2025
    "M/DD/YYYY",   // 8/17/2025
    "MM/D/YYYY",   // 08/7/2025
    "YYYY-MM-DD",  // 2025-08-17
    "YYYY/MM/DD"   // 2025/08/17
  ]);

  /*if (parsed.isValid()) {
    console.log("✅ Strict parsed:", dateStr, "=>", parsed.format("DD-MM-YYYY"));
    return parsed.format("DD-MM-YYYY"); // or parsed.toDate() if Date object needed
  }

  // Loose mode (let dayjs guess)
  parsed = dayjs(dateStr);
  if (parsed.isValid()) {
    console.log("✅ Loose parsed:", dateStr, "=>", parsed.format("DD-MM-YYYY"));
    return parsed.format("DD-MM-YYYY");
  }

  console.log("❌ Could not parse:", dateStr, "=> returning today");
  return dayjs().format("DD-MM-YYYY");*/
   if (parsed.isValid()) {
      return parsed.toDate();
    }

    parsed = dayjs(dateStr);
    return parsed.isValid() ? parsed.toDate() : new Date();
  
};
  useEffect(() => {
    const Name = AsyncStorage.getItem("username");
    setloginFacultyName(Name);
    if (PressReportData) {
      debugger;;
      //setId(contentdetails.id || 0);
      setNewspaperName(PressReportData.NameOfNewspaper);
      setPressReportType(PressReportData.PressReportsType || "");
      setPage(PressReportData.NewspaperPage);
      setEdition(PressReportData.NewspaperEdition);
     // setFormattedPublishDate(PressReportData.DateOfPublished);
     // ✅ Date normalization
      const parsedDate = parseDate(PressReportData.DateOfPublished);
      setFormattedDate(dayjs(parsedDate).format("DD-MM-YYYY"));
      //setFormattedPublishDate(parsedDate || new Date());
      //setFormattedPublishDate(parsedDate);
      setDescriptionOfAward(PressReportData.DescriptionOfAward);
      setDescriptionOfEvent(PressReportData.DescriptionOfEvent);
      setDescriptionOfFunction(PressReportData.DescriptionOfFunction);
      setDescriptionOfOthers(PressReportData.DescriptionOfOthers);
      /*setInstitutionProgrammesOrCIICP(
        PressReportData.InstitutionProgrammesOrCIICP
      );
      if (PressReportData.InstitutionProgrammesOrCIICP) {
        setSelectedOption(
          PressReportData.InstitutionProgrammesOrCIICP.toLowerCase()
        );
      }*/
      if (PressReportData.InstitutionProgrammesOrCIICP) {
  let value = PressReportData.InstitutionProgrammesOrCIICP;

  // Special case: keep CIICP in all caps
  if (value.toUpperCase() === "CIICP") {
    setInstitutionProgrammesOrCIICP("CIICP");
    setSelectedOption("CIICP");
  } else {
    const normalized =
      value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
    setInstitutionProgrammesOrCIICP(normalized);
    setSelectedOption(normalized);
  }
}
    }
  }, []);

   const requestPermissions = async () => {
     const { status: mediaLibraryStatus } =
       await ImagePicker.requestMediaLibraryPermissionsAsync();
     const { status: cameraStatus } =
       await ImagePicker.requestCameraPermissionsAsync();
 
     return mediaLibraryStatus === "granted" && cameraStatus === "granted";
   };

   const pickImage = async () => {
       try {
         const result = await ImagePicker.launchImageLibraryAsync({
           mediaTypes: ImagePicker.MediaTypeOptions.Images,
           allowsEditing: true,
           selectionLimit: 0,
           quality: 1,
         });
   
         if (!result.canceled) {
           const selectedImages = result.assets.map((asset) => asset.uri);
           setSelectedFile(result);
           //console.log("Selected image:", result);
         }
       } catch (err) {
         console.log("Error picking image:", err);
       }
     };
   
   // Handle picking an image from the media library
   const pickDocument = async (fileType) => {
       try {
         
         let type;
         switch (fileType) {
        
           case "Document":
             type = [
               "application/pdf",
               "application/msword",
               "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
               "application/vnd.ms-excel",
               "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
             ];
             break;
           
           case "Image":
             type = ["image/*"];
             break;
           default:
             type = "*/*"; // fallback
         }
   
   
         const result = await DocumentPicker.getDocumentAsync({
           type,
                
                   
                                            
                     
                                          
        
           copyToCacheDirectory: true,
         });
   
         if (result.type === "cancel") return; 
         
         const selectedFileName = result.assets[0].name;
                                        
         /*const fileList =
         PressReportData && Array.isArray(files)
             ? files
             : [];*/
         const fileExists = fileList.some((file) => file === selectedFileName);
         if (fileExists) {
           Alert.alert("File already exists", "Please select a different file.");
         } else {
                           
           setSelectedFile(result);
           Alert.alert("File Selected", `File name: ${selectedFileName}`);
                            
         }
       } catch (err) {
         console.log("Error picking document:", err);
       }
     };
   
     // Handle button click to choose file type
     const handleAttach = async () => {
       const permissionGranted = await requestPermissions();
       if (permissionGranted) {
         const options = ["Image", "Document",  "Cancel"];
         const cancelButtonIndex = 4;
   
         showActionSheetWithOptions(
           {
             title: "Attach File",
             message: "Please select the type of file you want to attach:",
             options,
             cancelButtonIndex,
             destructiveButtonIndex: cancelButtonIndex, // Makes cancel button styled
           },
           (buttonIndex) => {
             if (buttonIndex === 0) {
               pickImage();
             } else if (buttonIndex === 1) {
               pickDocument("Document");
             } 
           }
         );
       } else {
         Alert.alert(
           "Permission Denied",
           "You need to grant permission to upload files."
         );
       }
     };
   const uploadActivity = async ({Id,ActivityID,ActivityName, formFiles }) => {
       try {
         
         const res = await UploadFile({
          Id,ActivityID,ActivityName, formFiles
         });
       } catch (error) {
        
                  
         Alert.alert("Error", "Failed to upload files.");
       }
     };

  const handleSavePress = async () => {
    debugger;
    if (!DateOfPublished || !PressReportsType) {
      setLoginErrMsg("Please fill in all mandatory fields.");
      return;
    }
    setLoginErrMsg("");
    setLoginLoading(true);
    const jsonData = {
      activityID: 46,
      DateOfPublished: dayjs(DateOfPublished).format("YYYY-MM-DD"),
      NameOfNewspaper,
      NewspaperEdition,
      NewspaperPage,
      PressReportsType,
      InstitutionProgrammesOrCIICP,
      DescriptionOfAward,
      DescriptionOfEvent,
      DescriptionOfFunction,
      DescriptionOfOthers,
    };
    const Data = {
      id: Id || 0,
      activityID: 46,
      departmentId: 0,
      data: JSON.stringify(jsonData),
      createdBy: LoginFacultyName?._j || "",
      createdDate: new Date(),
      modifiedBy: LoginFacultyName?._j || "",
      modifiedDate: new Date(),
    };
    try {
      let res;
      if (PressReportData) {
        res = await updatePressRepReq(Data);
      } else {
        res = await savePressRepReq(Data);
      }

      if (
              res &&
              res.data &&
              Array.isArray(res.data.data) &&  // Check if res.data.data is an array
              (
                (res.data.data.length === 0 && res.data.status === 200) || // If data is empty and status is 200
                (res.data.data.length === 1 && res.data.status === 200)   // If data contains 1 item and status is 200
              )
            ) {
              const contentId = res.data.data.length === 0 ? Id : res.data.data[0].id;
             // const TypeofUser = "Events";
        
              // Check if selected files exist
              if (selectedFile?.assets && selectedFile?.assets.length > 0) {
                const formFiles = selectedFile;
                //const fileName = selectedFile.assets[0].fileName;
                //const fileNameWithoutExtension = fileName.split('.').slice(0, -1).join('.');
      
                // Upload the selected files
               uploadActivity({
                    Id: contentId,
                    //FileName: fileName,
                    ActivityID: 46,
                    ActivityName: "PressReports",
      
                    // TypeofUser,
                    formFiles,
                  });
                
              }
      Alert.alert(
        "Success",
        PressReportData
          ? "PressReport updated successfully!"
          : "PressReport saved successfully!",
        [
          {
            text: "OK",
            onPress: () => {
              navigation.navigate("PressReport");
            },
          },
        ]
      );} else {
        throw new Error("Unexpected response from the server.");
      }
    } catch (error) {
      setLoginErrMsg(
        error.errorMsg ||
          error.message ||
          "Failed to save/update PressReport. Please try again."
      );
    } finally {
      setLoginLoading(false);
    }
  };
  useEffect(() => {
    if (PressReportsType === "Function") {
      setDescriptionOfEvent("");
      setDescriptionOfAward("");
      setDescriptionOfOthers("");
    } else if (PressReportsType === "Event") {
      setDescriptionOfFunction("");
      setDescriptionOfAward("");
      setDescriptionOfOthers("");
    } else if (PressReportsType === "Award") {
      setDescriptionOfFunction("");
      setDescriptionOfEvent("");
      setDescriptionOfOthers("");
    } else if (PressReportsType === "Others") {
      setDescriptionOfFunction("");
      setDescriptionOfEvent("");
      setDescriptionOfAward("");
    }
  }, [PressReportsType]);

  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.backgroundCard}>
          {/* Radio Buttons */}
          <View style={styles.radioGroup}>
  <View style={styles.radioButtonContainer}>
    <View style={styles.radioButtonItem}>
      <RadioButton
        value="Institution"
        status={
          InstitutionProgrammesOrCIICP === "Institution"
            ? "checked"
            : "unchecked"
        }
        onPress={() => setInstitutionProgrammesOrCIICP("Institution")}
      />
      <Text>Institution</Text>
    </View>

    <View style={styles.radioButtonItem}>
      <RadioButton
        value="Programmes"
        status={
          InstitutionProgrammesOrCIICP === "Programmes"
            ? "checked"
            : "unchecked"
        }
        onPress={() => setInstitutionProgrammesOrCIICP("Programmes")}
      />
      <Text>Programmes</Text>
    </View>

    <View style={styles.radioButtonItem}>
      <RadioButton
        value="CIICP"
        status={InstitutionProgrammesOrCIICP === "CIICP" ? "checked" : "unchecked"}
        onPress={() => setInstitutionProgrammesOrCIICP("CIICP")}
      />
      <Text>CIICP</Text>
    </View>
  </View>
</View>
          {/* Date of Published */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Date of Published <Text style={styles.required}>*</Text>
            </Text>
            <TouchableOpacity onPress={() => setShowDatePicker(true)}>
              <TextInput
                style={styles.input}
                value={formattedDate}
               // value={DateOfPublished ? dayjs(DateOfPublished).format("DD-MM-YYYY") : ""}
                editable={false}
                placeholder="dd-mm-yyyy"
              />
            </TouchableOpacity>
          </View>

          {/* Newspaper Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Name of Newspaper</Text>
            <TextInput
              style={styles.input}
              value={NameOfNewspaper}
              onChangeText={setNewspaperName}
              placeholder="Enter newspaper name"
            />
          </View>

          {/* Newspaper Edition */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Newspaper Edition</Text>
            <TextInput
              style={styles.input}
              value={NewspaperEdition}
              onChangeText={setEdition}
              placeholder="Enter edition"
            />
          </View>

          {/* Newspaper Page */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Newspaper Page</Text>
            <TextInput
              style={styles.input}
              value={NewspaperPage}
              onChangeText={setPage}
              placeholder="Enter page number"
            />
          </View>

          {/* Press Report Types */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Press Report Type <Text style={styles.required}>*</Text>
            </Text>
            <TouchableOpacity
              style={styles.input}
              onPress={() => setReportTypeModalVisible(true)}
            >
              <Text>{PressReportsType || "Select a type"}</Text>
            </TouchableOpacity>
          </View>

          {/* Modal for Report Type */}
          <Modal
            transparent={true}
            animationType="slide"
            visible={reportTypeModalVisible}
            onRequestClose={() => setReportTypeModalVisible(false)}
          >
            <TouchableOpacity
              style={styles.modalBackground}
              activeOpacity={1}
              onPressOut={() => setReportTypeModalVisible(false)}
            >
              <View style={styles.modalContainerWrapper}>
                <View style={styles.modalContainer}>
                  <ScrollView>
                    <Text style={{ color: "gray", fontSize: 16, padding: 10 }}>
                      Select Press Report Type
                    </Text>
                    {reportTypes.map((reportItem) => (
                      <TouchableOpacity
                        key={reportItem.value}
                        style={styles.dropdownItem}
                        onPress={() => {
                          setPressReportType(reportItem.value);
                          setReportTypeModalVisible(false);
                        }}
                      >
                        <Text style={styles.itemText}>{reportItem.label}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              </View>
            </TouchableOpacity>
          </Modal>
          {PressReportsType === "Function" && (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Description of Function</Text>
              <TextInput
                multiline
                value={DescriptionOfFunction}
                onChangeText={setDescriptionOfFunction}
                placeholder="Enter Function Description"
                style={{
                  borderColor: "#ced4da",
                  borderWidth: 1,
                  padding: 15,
                  marginTop: 10,
                  marginBottom: 5,
                  borderRadius: 5,
                  fontSize: 16,
                  maxHeight: 150,
                }}
              />
            </View>
          )}

          {PressReportsType === "Event" && (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Description of Event</Text>
              <TextInput
                multiline
                value={DescriptionOfEvent}
                onChangeText={setDescriptionOfEvent}
                placeholder="Enter Event Description"
                style={{
                  borderColor: "#ced4da",
                  borderWidth: 1,
                  padding: 15,
                  marginTop: 10,
                  marginBottom: 5,
                  borderRadius: 5,
                  fontSize: 16,
                  maxHeight: 150,
                }}
              />
            </View>
          )}

          {PressReportsType === "Award" && (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Description of Award</Text>
              <TextInput
                multiline
                value={DescriptionOfAward}
                onChangeText={setDescriptionOfAward}
                placeholder="Enter Award Description"
                style={{
                  borderColor: "#ced4da",
                  borderWidth: 1,
                  padding: 15,
                  marginTop: 10,
                  marginBottom: 5,
                  borderRadius: 5,
                  fontSize: 16,
                  maxHeight: 150,
                }}
              />
            </View>
          )}

          {PressReportsType === "Others" && (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Description of Others</Text>
              <TextInput
                multiline
                value={DescriptionOfOthers}
                onChangeText={setDescriptionOfOthers}
                placeholder="Enter Other Description"
                style={{
                  borderColor: "#ced4da",
                  borderWidth: 1,
                  padding: 15,
                  marginTop: 10,
                  marginBottom: 5,
                  borderRadius: 5,
                  fontSize: 16,
                  maxHeight: 150,
                }}
              />
            </View>
          )}

          {/* File Attachment */}
          <View style={styles.inputGroup}>
            <TouchableOpacity
              onPress={handleAttach}
              style={styles.attachbutton}
            >
              <Text style={styles.buttonText}>PressReport Clippings</Text>
            </TouchableOpacity>
           
           
            {(fileList?.length > 0  || selectedFile) && (
              <View style={{ marginTop: 20 }}>
                {fileList?.map((file, index) => (
                  <View key={index} style={styles.fileRow}>
                    <Text style={styles.fileNameText}>
                      {file} {/* Assuming file is the file name */}
                    </Text>
                  </View>
                ))}
                {/* Display the selected file from selectedFile */}
                {selectedFile?.assets && selectedFile.assets.length > 0 && (
                  <View style={styles.fileRow}>
                    <Text style={styles.fileNameText}>
                      {selectedFile.assets[0].fileName ||
                        selectedFile.assets[0].name}
                    </Text>

                    {/* Cancel icon for the selected file */}
                    <TouchableOpacity
                      onPress={() => {
                        // Clear the selected file
                        setSelectedFile(null);
                      }}
                      style={styles.cancelIcon}
                    >
                      <AntDesign name="closecircle" size={20} color="red" />
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            )}
          </View>

          {/* Submit Button */}
          <View style={styles.buttonContainer}>
            {PressReportData ? (
              <>
                <TouchableOpacity
                  style={styles.button}
                  onPress={handleSavePress}
                >
                  <Text style={styles.buttonText}>Update</Text>
                  {loginLoading && (
                    <View style={{ marginLeft: 10 }}>
                      <ActivityIndicator color="white" />
                    </View>
                  )}
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => navigation.navigate("PressReport")}
                >
                  <Text style={styles.buttonText}>Cancel</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <TouchableOpacity
                  style={styles.button}
                  onPress={handleSavePress}
                >
                  <Text style={styles.buttonText}>Save</Text>
                  {loginLoading && (
                    <View style={{ marginLeft: 10 }}>
                      <ActivityIndicator color="white" />
                    </View>
                  )}
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => navigation.navigate("PressReport")}
                >
                  <Text style={styles.buttonText}>Cancel</Text>
                </TouchableOpacity>
              </>
            )}
          </View>

          {/* Date Picker */}
          {showDatePicker && (
            <DateTimePicker
              value={DateOfPublished || new Date()}
              mode="date"
              display="default"
              onChange={handleDateChange}
              minimumDate={new Date()}
            />
          )}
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
  },
  attachbutton: {
    backgroundColor: "#7292CF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    alignItems: "center",
  },
  backgroundCard: {
    flex: 1,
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
  radioGroup: { marginBottom: 20 },
  radioButtonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  radioButtonItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 20,
  },
  inputGroup: { marginBottom: 15, borderColor: "#ddd" },
  label: { fontSize: 16, marginBottom: 5, color: "#000", fontWeight: "bold" },
  required: { color: "red" },
  input: {
    borderRadius: 5,
    padding: 15,
    fontSize: 16,
    color: "black",
    borderWidth: 1,
    borderColor: "#ced4da",
  },
  //attachButton: { padding: 10, backgroundColor: "#007BFF", borderRadius: 5 },
  buttonText: { color: "white", fontSize: 16 },
  cancelText: { color: "red", textAlign: "center", marginTop: 5 },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },
  button: {
    backgroundColor: "#7292CF",
    padding: 10,
    borderRadius: 5,
    width: "45%",
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
  },

  modalBackground: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContainerWrapper: { alignItems: "center" },
  modalContainer: {
    width: "80%",
    backgroundColor: "#FFF",
    borderRadius: 10,
    padding: 10,
  },
  dropdownItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },
  itemText: { fontSize: 16, flexWrap: "wrap", color: "black" },
  fileNameText: {
    padding: 15,
    fontSize: 16,
    color: "black",
    flexWrap: "wrap",
    alignItems: "center",
    //borderRadius: 5,
    flex: 1, // Makes the text take available space
    marginRight: 10, // Add some space between the text and icon
  },
  fileRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    flex: 1,
    borderBottomWidth: 1, // Line below the row
    borderBottomColor: "gray", // Line color  // Sets the border color
  },
});

export default AddReport;
