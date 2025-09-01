import AsyncStorage from "@react-native-async-storage/async-storage";
import { Picker } from "@react-native-picker/picker";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Modal,
} from "react-native";
import { publicAxios } from "../../../api/config";
import { ApiKey } from "../../../api/endpoint";
import {UploadInfoGaloreFile} from "../../../api/assignmentapi/assignment"
import DateTimePicker from "@react-native-community/datetimepicker";
import dayjs from "dayjs";
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import { AntDesign } from "@expo/vector-icons";
import { useActionSheet } from "@expo/react-native-action-sheet";
const AddFeedback = () => {
 const { showActionSheetWithOptions } = useActionSheet();
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [id, setId] = useState(0);
  const [loginLoading, setLoginLoading] = useState(false);
  const [SaveLoading, setSaveLoading] = useState(false);
    const [files, setFiles] = useState([]);
    const [fileList, setfileList] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const navigation = useNavigation();
  
   const [showDatePicker, setShowDatePicker] = useState(false);
    const [ValidDate, setEventDate] = useState();
  
    const handleDateChange = (event, selectedDate) => {
    
      setShowDatePicker(false); // Close date picker when a date is selected
      if (selectedDate) {
        setEventDate(new Date(selectedDate)); // Update dueDate state
      }
    };
  const handleCancel = () => {
    navigation.navigate("InfoGalore");
  };
 const formattedDueDate = ValidDate
    ? dayjs(ValidDate).format("YYYY-MM-DD")
    : "";

    /*const requestPermissions = async () => {
        const { status: mediaLibraryStatus } =
          await ImagePicker.requestMediaLibraryPermissionsAsync();
        const { status: cameraStatus } =
          await ImagePicker.requestCameraPermissionsAsync();
    
        return mediaLibraryStatus === "granted" && cameraStatus === "granted";
      };
      // Handle picking an image from the media library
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
    
      // Handle picking a document file
      const pickDocument = async () => {
        try {
      
          const result = await DocumentPicker.getDocumentAsync({
            type: [
              "application/pdf",
              "application/msword",
              "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
              "application/vnd.ms-excel",
              "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            ],
            copyToCacheDirectory: true,
          });
    
          if (!result.canceled) {
            const selectedFileName = result.assets[0].name;
     
            
          //const fileList = departmentEvent && Array.isArray(departmentEvent.fileList) ? departmentEvent.fileList : [];
          //const fileExists = fileList.some(file => file === selectedFileName);

            // if (fileExists) {
            //    Alert.alert("File already exists", "Please select a different file.");
            //  } else {
              // If no match, set the selected file
              setSelectedFile(result);
            //}
            //console.log("Selected document:", result);
          }
        } catch (err) {
          console.log("Error picking document:", err);
        }
      };
    
      // Handle button click to choose file type
      const handleAttach = async () => {
        const permissionGranted = await requestPermissions();
        if (permissionGranted) {
          Alert.alert(
            "Choose File Type",
            "What type of file would you like to attach?",
            [
              { text: "Image", onPress: () => pickImage() },
              { text: "Document", onPress: () => pickDocument() },
              { text: "Cancel", style: "cancel" },
            ],
            { cancelable: true }
          );
        } else {
          Alert.alert(
            "Permission Denied",
            "You need to grant permission to upload files."
          );
        }
      };*/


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
                 
                                 
                 setSelectedFile(result);
                 Alert.alert("File Selected", `File name: ${selectedFileName}`);
                                  
               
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
         /*const uploadActivity = async ({Id,formFiles,ValidDate }) => {
             try {
               
               const res = await UploadInfoGaloreFile({
                Id,formFiles,ValidDate
               });
               return res;
             } catch (error) {
              
                        
               Alert.alert("Error", "Failed to upload files.");
             }
           };*/
      const handleSavePress = async () => {
      debugger;
       if (selectedFile?.assets && selectedFile?.assets.length > 0) {
                const formFiles = selectedFile;
             debugger;
                // Upload the selected files
                try {
                  const uploadResponse = await UploadInfoGaloreFile({
                    Id: 0,                   
                    formFiles,
                    ValidDate:formattedDueDate
                  });

                  if(uploadResponse===200){
                    Alert.alert(
                              "Success",
                              
                                "Information Galore upload successfully!",
                              [
                                {
                                  text: "OK",
                                  onPress: () => {
                                    navigation.navigate("InfoGalore");
                                  },
                                },
                              ]
                            );
                          }
                }
                catch(error){
                  console.log("Error picking document:", error);
                }
               
            }
       }
       
  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />

      
      <View style={styles.backgroundcard}>
        {loginLoading && (
          <ActivityIndicator
            size="large"
            color="#7292CF"
            style={styles.loadingIndicator}
          />
        )}
        <ScrollView contentContainerStyle={styles.container}>
          

          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Valid Date <Text style={styles.required}>*</Text>
            </Text>
            <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                          <TextInput
                            style={styles.input}
                            value={formattedDueDate}
                            /* value={
                              dueDate
                                ? dayjs(dueDate).format("DD/MM/YYYY")
                                : ""
                            }*/
                            editable={false}
                            pointerEvents="none"
                            placeholder="Select date"
                          />
                        </TouchableOpacity>
          </View>

        
          <View style={styles.inputGroup}>
            <TouchableOpacity
              onPress={handleAttach}
              style={styles.attachbutton}
            >
              <Text style={styles.buttonText}>Attach File</Text>
            </TouchableOpacity>

            {(selectedFile) && (
              <View style={{ marginTop: 20 }}>
              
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

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button}onPress={handleSavePress}>
              <Text style={styles.buttonText}>Upload</Text>
              {SaveLoading && (
                <View style={{ marginLeft: 10 }}>
                  <ActivityIndicator color="white" />
                </View>
              )}
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={handleCancel}>
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={ValidDate || new Date()}
              mode="date"
              display="default"
              onChange={handleDateChange}
              minimumDate={new Date()}
            />
          )}
          {!!loginErrMsg && <Text style={styles.errorText}>{loginErrMsg}</Text>}
        </ScrollView>
      </View>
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
  inputGroup: {
    marginBottom: 15,
    borderColor: "#ddd",
  },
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
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: "#000",
    fontWeight: "bold",
  },
  input: {
    borderRadius: 5,
    padding: 15,
    fontSize: 16,
    color: "black",
    borderWidth: 1,
    borderColor: "#ced4da",
  },
 
  
  backgroundcard: {
    flex: 1,
    marginTop: 55,
    backgroundColor: "white",
    //borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    height: "100%",
  },
  

  removeText: {
    color: "red",
    marginLeft: 10,
    fontWeight: "bold",
  },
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
  buttonText: {
    color: "white",
    fontSize: 16,
  },
  errorText: {
    color: "red",
    marginTop: 10,
    textAlign: "center",
  },
  required: {
    color: "red",
    // width:20
  },

 

 



  
  
  attachbutton: {
    backgroundColor: "#7292CF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    alignItems: "center",
    marginTop:15,
  },
 
});

export default AddFeedback;
