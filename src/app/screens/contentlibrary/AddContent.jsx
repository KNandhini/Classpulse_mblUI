import React, { useState, useEffect } from "react";
import { publicAxios } from "../../../api/config";
import { ApiKey } from "../../../api/endpoint";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
  ActivityIndicator,
  Modal,
  FlatList,
} from "react-native";
//mport Icon from "react-native-vector-icons/FontAwesome";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import dayjs from "dayjs";
import AsyncStorage from "@react-native-async-storage/async-storage";

import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
//import * as Permissions from "expo-permissions";
import { AntDesign } from "@expo/vector-icons";
import { UploadContentLibFile } from "../../../api/assignmentapi/assignment";
import {
  saveContentLibReq,
  updateContentLibReq,
} from "../../../api/contentlibapi/contentlib";
//import { format } from 'date-fns';
import { useActionSheet } from "@expo/react-native-action-sheet";

const AddContent = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { contentdetails } = route.params || {}; // Default to empty object if undefined
 console.log(contentdetails,"content");
  const { showActionSheetWithOptions } = useActionSheet();
  const [departments, setDepartments] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [sections, setSections] = useState([]);
  // State variables for all fields
  const [id, setId] = useState(0);
  const [departmentId, setDepartmentId] = useState(0);
  const [departmentName, setDepartmentName] = useState("");
  const [departmentCode, setDepartmentCode] = useState("");
  const [facultyRegNo, setFacultyRegNo] = useState("");
  const [sem, setSem] = useState("");
  const [year, setYear] = useState(0);
  const [section, setSec] = useState("");
  const [subjectId, setSubjectId] = useState(0);
  const [subjectCode, setSubjectCode] = useState("");
  const [subjectShortForm, setSubjectShortForm] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [facultyId, setFacultyId] = useState(0);
  const [FacultyName, setFacultyName] = useState("");
  const [title, setTopic] = useState("");
  const [description, setDescription] = useState("");
  const [fileName, setFileName] = useState("");
  const [filePath, setFilePath] = useState("");
  const [files, setFiles] = useState([]);
  const [fileList, setfileList] = useState([]);
  const [createdBy, setCreatedBy] = useState("");
  const [createdDate, setGivenDate] = useState(new Date());
  const [expiryDate, setexpiryDate] = useState("");
  const [modifiedBy, setModifiedBy] = useState("");
  const [modifiedDate, setModifiedDate] = useState(new Date());

  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [editLoading, seteditLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [currentDateType, setCurrentDateType] = useState(""); // 'assign' or 'due'
  const [loginUser, setloginUser] = useState("");

  const [LoginFacultyName, setloginFacultyName] = useState("");
  const [departmentModalVisible, setDepartmentModalVisible] = useState(false);

  const [selectedFile, setSelectedFile] = useState(null);
  //const [departmentModalVisible, setDepartmentModalVisible] = useState(false);
  const [yearModalVisible, setYearModalVisible] = useState(false);
  const [semesterModalVisible, setSemesterModalVisible] = useState(false);
  const [sectionModalVisible, setSectionModalVisible] = useState(false);

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(false); // Close date picker when a date is selected
    if (selectedDate) {
      setexpiryDate(selectedDate); // Update dueDate state
    }
  };

  // Show date picker on click
  const showDatePickerHandler = () => {
    setShowDatePicker(true);
  };

  /*const showDatePickerHandler = (dateType) => {
    setCurrentDateType(dateType);
    setShowDatePicker(true);
  };*/

  const semesters = [
    { label: "Odd", value: "Odd" },
    { label: "Even", value: "Even" },
  ];

  const years = [
    { label: "1st Year", value: 1 },
    { label: "2nd Year", value: 2 },
    { label: "3rd Year", value: 3 },
  ];
  let mapDataWithKeys = (data) => {
    return data.map((item, index) => ({
      key: index, // Use index as a key
      label: item,
      value: item,
    }));
  };

  useEffect(() => {
    // Start loading
    // Fetch departments and subjects
    const fetchDropdownData = async () => {
      seteditLoading(true);
      try {
        const userId = await AsyncStorage.getItem("id");
        const Name = await AsyncStorage.getItem("username");
        setloginFacultyName(Name);
        setloginUser(parseInt(userId, 10));// Set the roleName state

        const [departmentsRes] = await Promise.all([
          publicAxios.get(`${ApiKey.getAllDepartment}`),
        ]);

        const [departmentsData] = await Promise.all([departmentsRes.data]);

        setDepartments(departmentsData);

        if (contentdetails) {
          setId(contentdetails.id || 0);
          setDepartmentId(contentdetails.departmentId || 0);
          setDepartmentName(contentdetails.departmentName || "");
          setDepartmentCode(contentdetails.departmentCode || "");
          setFacultyRegNo(contentdetails.facultyRegNo || "");
          setSem(contentdetails.sem || "");
          setYear(contentdetails.year || 0);
          setSec(contentdetails.section || "");
          setSubjectId(contentdetails.subjectId || 0);
          setSubjectCode(contentdetails.subjectCode || "");
          setSubjectShortForm(contentdetails.subjectShortForm || "");
          setSubjectName(contentdetails.subjectName || "");
          setTopic(contentdetails.title || "");
          setDescription(contentdetails.description || "");
          setFileName(contentdetails.fileName || "");
          setFilePath(contentdetails.filePath || "");
          setFiles(contentdetails.files || []);
          setfileList(contentdetails.fileList || []);
          setCreatedBy(contentdetails.createdBy || "");
          setGivenDate(new Date(contentdetails.createdDate) || new Date());
          setexpiryDate(new Date(contentdetails.expiryDate) || "");
          setModifiedBy(contentdetails.modifiedBy || "");
          setModifiedDate(new Date(contentdetails.modifiedDate) || new Date());
          setFacultyName(contentdetails.FacultyName || "");
          setFacultyId(contentdetails.facultyId || 0);
        }
        await fetchSections(
          contentdetails ? contentdetails.departmentId : 0,
          contentdetails ? contentdetails.year : 0,
          contentdetails ? contentdetails.sem : ""
        );
      } catch (error) {
        setLoginErrMsg(error.errorMsg);
      } finally {
        seteditLoading(false); // End loading
      }
    };

    fetchDropdownData();
  }, [contentdetails]);

  const fetchSections = async (deptId, yr, sem) => {
    try {
      const body = {
        departmentId: deptId || 0,
        year: yr || 0,
        sem: sem || "",
      };
      const response = await publicAxios.post(`${ApiKey.getAllSection}`, body);
      const filteredData = response.data.filter((item) => item !== "");
      const mappedOptions = mapDataWithKeys(filteredData);
      // If no sections are available, set a default option
      /* if (mappedOptions.length === 0) {
        mappedOptions.push({
          key: 0,
          label: "No sections available",
          value: "",
          color: "gray",
        });
      }*/
      setSections(mappedOptions);
    } catch (error) {
      setLoginErrMsg(error.message || "An error occurred.");
    } /*finally {
      setEditLoading(false); // Ensure loading state is set to false
    }*/
  };

  useEffect(() => {
    if (departmentId && year && sem) {
      fetchSections(departmentId, year, sem);
    }
  }, [departmentId, year, sem]);

  const handleDepartmentChange = (
    selectedDepartmentName,
    selectedDepartmentId
  ) => {
    setDepartmentName(selectedDepartmentName);
    setDepartmentId(selectedDepartmentId);
    setYear("");
    setSem("");
    setSec("");
    setSections([]);
  };
  const handleYearChange = (selectedYear) => {
    setYear(selectedYear);
    setSem("");
    setSec("");
    setSections([]);
  };
  const handleSemesterChange = (selectedSemester) => {
    setSem(selectedSemester);
    setSec("");
    setSections([]);
  };
  const handleSectionChange = (selectedSection) => {
    setSec(selectedSection);
    // setSec('');
  };

  ///
  const requestPermissions = async () => {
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
        case "Audio":
          type = ["audio/*"];
          break;
        case "Video":
          type = ["video/*"];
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
																			
      const fileList =
      contentdetails && Array.isArray(contentdetails.fileList)
          ? contentdetails.fileList
          : [];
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
      const options = ["Image", "Document", "Audio", "Video", "Cancel"];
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
          } else if (buttonIndex === 2) {
            pickDocument("Audio");
          } else if (buttonIndex === 3) {
            pickDocument("Video");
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
const uploadAttachedFiles = async ({ id, TypeofUser, formFiles }) => {
    try {
      
      const res = await UploadContentLibFile({
        id,
        TypeofUser,
        formFiles,
      });
    } catch (error) {
			
							  
      Alert.alert("Error", "Failed to upload files.");
    }
  };
  const handleSavePress = async () => {
    if (!departmentName || !sem || !year || !title || !expiryDate || !section) {
      setLoginErrMsg("Please fill in all mandatory fields.");
      return;
    }
    setLoginErrMsg("");
    setLoginLoading(true);

    const Data = {
      id: contentdetails ? contentdetails.id : 0,
      departmentId,
      year,
      sem,
      expiryDate:dayjs(expiryDate).format("YYYY-MM-DD"),
      section: section,
      title,
      description,
      facultyId: contentdetails ? contentdetails.facultyId : loginUser,

      createdBy: LoginFacultyName,
      createdDate: new Date(),
      modifiedBy: LoginFacultyName,
      modifiedDate: new Date(),
    };

    try {
      let res;
      if (contentdetails) {
        res = await updateContentLibReq(Data);
      } else {
        res = await saveContentLibReq(Data);
      }

      // Check for success status
      if (res && (res.data === 204 || res.data.status === 201)) {
        
        const contentId = res.data === 204 ? id : res.data.data.id;
        const TypeofUser = "ContentLib";

        // Check if selected files exist
        if (selectedFile?.assets && selectedFile?.assets.length > 0) {
          const formFiles = selectedFile;

          // Upload the selected files
          uploadAttachedFiles({
									  
			   
																   
            id: contentId,
            TypeofUser,
            formFiles,
          });
        }

        Alert.alert(
          "Success",
          contentdetails
            ? "ContentLib updated successfully!"
            : "ContentLib saved successfully!",
          [
            {
              text: "OK",
              onPress: () => {
                navigation.navigate("ContentLibrary");
              },
            },
          ]
        );
      } else {
        throw new Error("Unexpected response from the server.");
      }
    } catch (error) {
      //console.error("Error in saving/updating ContentLib:", error);
      setLoginErrMsg(
        error.errorMsg ||
          error.message ||
          "Failed to save/update ContentLib. Please try again."
      );
    } finally {
      setLoginLoading(false);
      //setLoginErrMsg("");
    }
  };

  //const formattedAssignDate = dayjs(createdDate).format('DD/MM/YYYY');
  const formattedDueDate = expiryDate
    ? dayjs(expiryDate).format("DD/MM/YYYY")
    : "";
  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.backgroundcard}>
          {editLoading && <ActivityIndicator size="large" color="#7292CF" />}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Department <Text style={styles.required}>*</Text>
            </Text>
            {departments.length > 0 ? (
              <TouchableOpacity
                style={styles.selectedItem}
                onPress={() => setDepartmentModalVisible(true)}
              >
                <Text
                  style={[
                    styles.selectedText,
                    { color: departmentName ? "black" : "gray" }, // Conditional color for text
                  ]}
                >
                  {departmentName || "Select department"}
                </Text>
              </TouchableOpacity>
            ) : (
              <Text style={styles.noSectionText}>No department available</Text>
            )}
            {/* Modal for Department Dropdown */}
            <Modal
              transparent={true}
              animationType="slide"
              visible={departmentModalVisible}
              onRequestClose={() => setDepartmentModalVisible(false)}
            >
              <TouchableOpacity
                style={styles.modalBackground} // Full-screen touchable for outside click
                activeOpacity={1} // Ensure only outside touches trigger the close
                onPressOut={() => setDepartmentModalVisible(false)} // Close on outside press
              >
                <View style={styles.modalContainerWrapper}>
                  <View style={styles.modalContainer} activeOpacity={1}>
                    <ScrollView>
                      <Text
                        style={{ color: "gray", fontSize: 16, padding: 10 }}
                      >
                        Select department
                      </Text>
                      {departments.map((department) => (
                        <TouchableOpacity
                          key={department.id}
                          style={styles.dropdownItem}
                          onPress={() => {
                            handleDepartmentChange(
                              department.name,
                              department.id
                            );
                            setDepartmentModalVisible(false); // Close modal
                          }}
                        >
                          <Text style={styles.itemText}>{department.name}</Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                </View>
              </TouchableOpacity>
            </Modal>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Year <Text style={styles.required}>*</Text>
            </Text>
            {years.length > 0 ? (
              <TouchableOpacity
                style={styles.selectedItem}
                onPress={() => setYearModalVisible(true)}
              >
                <Text
                  style={[
                    styles.selectedText,
                    { color: year ? "black" : "gray" }, // Conditional color for text
                  ]}
                >
                  {year || "Select year"}
                </Text>
              </TouchableOpacity>
            ) : (
              <Text style={styles.noSectionText}>No year available</Text>
            )}
            {/* Modal for Year Dropdown */}
            <Modal
              transparent={true}
              animationType="slide"
              visible={yearModalVisible}
              onRequestClose={() => setYearModalVisible(false)}
            >
              <TouchableOpacity
                style={styles.modalBackground}
                activeOpacity={1}
                onPressOut={() => setYearModalVisible(false)}
              >
                <View style={styles.modalContainerWrapper}>
                  <View style={styles.modalContainer} activeOpacity={1}>
                    <ScrollView>
                      <Text
                        style={{ color: "gray", fontSize: 16, padding: 10 }}
                      >
                        Select year
                      </Text>
                      {years.map((yearItem) => (
                        <TouchableOpacity
                          key={yearItem.value}
                          style={styles.dropdownItem}
                          onPress={() => {
                            handleYearChange(yearItem.value);
                            setYearModalVisible(false); // Close modal
                          }}
                        >
                          <Text style={styles.itemText}>{yearItem.label}</Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                </View>
              </TouchableOpacity>
            </Modal>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Semester <Text style={styles.required}>*</Text>
            </Text>
            {semesters.length > 0 ? (
              <TouchableOpacity
                style={styles.selectedItem}
                onPress={() => setSemesterModalVisible(true)}
              >
                <Text
                  style={[
                    styles.selectedText,
                    { color: sem ? "black" : "gray" }, // Conditional color for text
                  ]}
                >
                  {sem || "Select semester"}
                </Text>
              </TouchableOpacity>
            ) : (
              <Text style={styles.noSectionText}>No semester available</Text>
            )}
            {/* Modal for Semester Dropdown */}
            <Modal
              transparent={true}
              animationType="slide"
              visible={semesterModalVisible}
              onRequestClose={() => setSemesterModalVisible(false)}
            >
              <TouchableOpacity
                style={styles.modalBackground}
                activeOpacity={1}
                onPressOut={() => setSemesterModalVisible(false)}
              >
                <View style={styles.modalContainerWrapper}>
                  <View style={styles.modalContainer} activeOpacity={1}>
                    <ScrollView>
                      <Text
                        style={{ color: "gray", fontSize: 16, padding: 10 }}
                      >
                        Select semester
                      </Text>
                      {semesters.map((semesterItem) => (
                        <TouchableOpacity
                          key={semesterItem.value}
                          style={styles.dropdownItem}
                          onPress={() => {
                            handleSemesterChange(semesterItem.value);
                            setSemesterModalVisible(false); // Close modal
                          }}
                        >
                          <Text style={styles.itemText}>
                            {semesterItem.label}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                </View>
              </TouchableOpacity>
            </Modal>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Section <Text style={styles.required}>*</Text>
            </Text>
            {sections.length > 0 ? (
              <TouchableOpacity
                style={styles.selectedItem}
                onPress={() => setSectionModalVisible(true)} // Trigger modal for section
              >
                <Text
                  style={[
                    styles.selectedText,
                    { color: section ? "black" : "gray" }, // Conditional color for text
                  ]}
                >
                  {section || "Select section"}
                </Text>
              </TouchableOpacity>
            ) : (
              <Text style={styles.noSectionText}>No sections available</Text>
            )}
            {/* Modal for Section Dropdown */}
            <Modal
              transparent={true}
              animationType="slide"
              visible={sectionModalVisible}
              onRequestClose={() => setSectionModalVisible(false)}
            >
              <TouchableOpacity
                style={styles.modalBackground}
                activeOpacity={1}
                onPressOut={() => setSectionModalVisible(false)}
              >
                <View style={styles.modalContainerWrapper}>
                  <View style={styles.modalContainer}>
                    <ScrollView>
                      <Text
                        style={{ color: "gray", fontSize: 16, padding: 10 }}
                      >
                        Select section
                      </Text>
                      {sections.map((section) => (
                        <TouchableOpacity
                          key={section.key}
                          style={styles.dropdownItem}
                          onPress={() => {
                            handleSectionChange(section.value);
                            setSectionModalVisible(false);
                          }}
                        >
                          <Text style={styles.itemText}>{section.label}</Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                </View>
              </TouchableOpacity>
            </Modal>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Title <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              value={title}
              onChangeText={setTopic}
              placeholder="Enter title"
              maxLength={50}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              // style={styles.input}
              value={description}
              onChangeText={setDescription}
              placeholder="Enter description"
              multiline
              //numberOfLines={3}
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
              maxLength={500}
            />
          </View>

          {/*<View style={styles.inputGroup}>
            <Text style={styles.label}>Assign Date</Text>
            <TouchableOpacity onPress={() => showDatePickerHandler('assign')}>
              <TextInput
                style={styles.input}
                value={formattedAssignDate}
                editable={false}
                pointerEvents="none"
              />
            </TouchableOpacity>
          </View>*/}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Expiry Date <Text style={styles.required}>*</Text>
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

            {(fileList.length > 0 || files.length > 0 || selectedFile) && (
              <View style={{ marginTop: 20 }}>
                {fileList.map((file, index) => (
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

          <View style={styles.buttonContainer}>
            {contentdetails ? (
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
                  onPress={() => navigation.navigate("ContentLibrary")}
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
                  onPress={() => navigation.navigate("ContentLibrary")}
                >
                  <Text style={styles.buttonText}>Cancel</Text>
                </TouchableOpacity>
              </>
            )}
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={expiryDate || new Date()}
              mode="date"
              display="default"
              onChange={handleDateChange}
              minimumDate={new Date()}
            />
          )}
          {!!loginErrMsg && <Text style={styles.errorText}>{loginErrMsg}</Text>}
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
    // padding: 20,
    flexGrow: 1,
  },
  inputGroup: {
    marginBottom: 15,
    borderColor: "#ddd",
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: "#000",
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ced4da",
    borderRadius: 5,
    padding: 15,
    fontSize: 16,
    color: "black",
  },
  
  buttonContainer: {
    //marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },
  backgroundcard: {
    flex: 1,
    marginTop: 30,
    backgroundColor: "white",
    // borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    height: "100%",
    paddingTop: 50,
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
  errorText: {
    color: "red",
    marginBottom: 20,
    fontSize: 18,
    textAlign: "center",
  },
  required: {
    color: "red",
    // width:20
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
  selectedItem: {
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    width: "100%",
  },
  selectedText: {
    fontSize: 16,
    color: "gray",
    padding: 5,
  },
  modalBackground: {
    flex: 1,

    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContainerWrapper: {
    width: "90%", // Set modal width
    maxHeight: "80%", // Limit height to 80% of screen, to prevent overflowing
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    backgroundColor: "white",
    width: "100%", // Full width inside the wrapper
    borderRadius: 10,
    padding: 10,
    maxHeight: 500,
    marginBottom: 15,
    // Set a maximum height to keep it scrollable if needed
  },
  dropdownItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  itemText: {
    fontSize: 16,
    flexWrap: "wrap",
    color: "black", // Allows text to wrap in multiple lines
  },

  noSectionText: {
    color: "gray",
    //fontStyle: 'italic',
    //paddingTop: 10,
    padding: 15,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    width: "100%",
    fontSize: 16,
  },
  attachbutton: {
    backgroundColor: "#7292CF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    alignItems: "center",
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
  /* downloadButton: {
    backgroundColor: '#007BFF',
    padding: 10,
    borderRadius: 5,
  },
  downloadButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },*/
});

export default AddContent;
