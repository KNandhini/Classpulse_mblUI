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
//import Icon from "react-native-vector-icons/FontAwesome";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import dayjs from 'dayjs';

import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  updateAssignmentReq,
  saveAssignmentReq,
 
} from "../../../api/assignmentapi/assignment";
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";

import { UploadContentLibFile } from "../../../api/assignmentapi/assignment";
import { AntDesign } from '@expo/vector-icons'; 
import { useActionSheet } from "@expo/react-native-action-sheet";
const AddAssignment = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { assignment,headertitle } = route.params || {}; // Default to empty object if undefined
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
  const [sec, setSec] = useState("");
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
  const [dueDate, setDueDate] = useState("");
  const [modifiedBy, setModifiedBy] = useState("");
  const [modifiedDate, setModifiedDate] = useState(new Date());

  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [editLoading, seteditLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [currentDateType, setCurrentDateType] = useState(""); // 'assign' or 'due'
  const [loginUser, setloginUser] = useState("");
  const [batchList, setBatchList] = useState([]);
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [subjectList, setSubjectList] = useState([]);
  const [LoginFacultyName, setloginFacultyName] = useState("");
  const [departmentModalVisible, setDepartmentModalVisible] = useState(false);
  const [subjectModalVisible, setSubjectModalVisible] = useState(false); // For Subject Modal
  const [selectedFile, setSelectedFile] = useState(null);
  //const [departmentModalVisible, setDepartmentModalVisible] = useState(false);
  const [yearModalVisible, setYearModalVisible] = useState(false);
  const [semesterModalVisible, setSemesterModalVisible] = useState(false);
  const [sectionModalVisible, setSectionModalVisible] = useState(false);
  // const [subjectModalVisible, setSubjectModalVisible] = useState(false);
  
  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(false); // Close date picker when a date is selected
    if (selectedDate) {
      setDueDate(selectedDate); // Update dueDate state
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
        setloginUser(userId); // Set the roleName state

        const [departmentsRes] = await Promise.all([
          publicAxios.get(`${ApiKey.getAllDepartment}`),
        ]);

        const [departmentsData] = await Promise.all([departmentsRes.data]);

        setDepartments(departmentsData);

        if (assignment) {
          setId(assignment.id || 0);
          setDepartmentId(assignment.departmentId || 0);
          setDepartmentName(assignment.departmentName || "");
          setDepartmentCode(assignment.departmentCode || "");
          setFacultyRegNo(assignment.facultyRegNo || "");
          setSem(assignment.sem || "");
          setYear(assignment.year || 0);
          setSec(assignment.section || "");
          setSubjectId(assignment.subjectId || 0);
          setSubjectCode(assignment.subjectCode || "");
          setSubjectShortForm(assignment.subjectShortForm || "");
          setSubjectName(assignment.subjectName || "");
          setTopic(assignment.title || "");
          setDescription(assignment.description || "");
          setFileName(assignment.fileName || "");
          setFilePath(assignment.filePath || "");
          setFiles(assignment.files || []);
          setfileList(assignment.fileList || []);
          setCreatedBy(assignment.createdBy || "");
          setGivenDate(new Date(assignment.createdDate) || new Date());
          setDueDate(new Date(assignment.dueDate) || "");
          setModifiedBy(assignment.modifiedBy || "");
          setModifiedDate(new Date(assignment.modifiedDate) || new Date());
          setFacultyName(assignment.FacultyName || "");
          setFacultyId(assignment.facultyId || 0);
        }
        await fetchSections(
          assignment ? assignment.departmentId : 0,
          assignment ? assignment.year : 0,
          assignment ? assignment.sem : ""
        );
        await fetchSubjects(
          assignment ? assignment.departmentId : 0,
          assignment ? assignment.year : 0,
          assignment ? assignment.sem : "",
          assignment ? assignment.sec : "",
          assignment ? assignment.selectedBatch : ""
        );
      } catch (error) {
        setLoginErrMsg(error.errorMsg);
      } finally {
        seteditLoading(false); // End loading
      }
    };

    fetchDropdownData();
  }, [assignment]);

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
  //batch

  const fetchBatchDetails = async (departmentId, year, semester, section) => {
    try {
      // seteditLoading(true);
      const response = await publicAxios.get(`${ApiKey.getallbatch}`);
      setBatchList(response.data);
      const filteredBatches = response.data.filter(
        (batch) =>
          batch.year === year &&
          batch.sem === semester &&
          batch.deptSection === section &&
          batch.departmentId === departmentId
      );

      setSelectedBatch(filteredBatches[0]?.batchName || null); // Set first batch as default
    } catch (error) {
      setLoginErrMsg(error.errorMsg);
    } /*finally {
      seteditLoading(false);
    }*/
  };

  useEffect(() => {
    if (departmentId && year && sem && sec) {
      fetchBatchDetails(departmentId, year, sem, sec);
    }
  }, [departmentId, year, sem, sec]);
  useEffect(() => {
    fetchSubjects();
  }, [selectedBatch]);

  const fetchSubjects = async () => {
    if (departmentId && year && sem && sec && selectedBatch) {
      try {
        //seteditLoading(true);
        const body = {
          Department: departmentId.toString() || "",
          Year: year.toString() || "",
          Sem: sem || "",
          Section: sec || "",
          batch: selectedBatch || "",
        };
        const response = await publicAxios.get(`${ApiKey.getallsubject}`, {
          params: body,
        });

        setSubjectList(response.data);
      } catch (error) {
        setLoginErrMsg(error.errorMsg);
      } /*finally {
        seteditLoading(false);
      }*/
    }
  };

  const sortedSubjectList = [...subjectList].sort((a, b) =>
    a.subjectName.localeCompare(b.subjectName)
  );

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
    setSubjectName("");
    setSubjectList([]);
  };
  const handleYearChange = (selectedYear) => {
    setYear(selectedYear);
    setSem("");
    setSec("");
    setSections([]);
    setSubjectName("");
    setSubjectList([]);
  };
  const handleSemesterChange = (selectedSemester) => {
    setSem(selectedSemester);
    setSec("");
    setSections([]);
    setSubjectName("");
    setSubjectList([]);
  };
  const handleSectionChange = (selectedSection) => {
    setSec(selectedSection);
    // setSec('');
    setSubjectName("");
    //setSubjectList([]);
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
       assignment && Array.isArray(assignment.fileList)
           ? assignment.fileList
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
    if (
      !departmentName ||
      !sem ||
      !year ||
      !subjectName ||
      !title ||
      !dueDate ||
      !sec
    ) {
      setLoginErrMsg("Please fill in all mandatory fields.");
      return;
    }
    setLoginErrMsg("");
    setLoginLoading(true);

    const Data = {
      id: assignment ? assignment.id : 0,
      departmentId,
      sem,
      year,
      section: sec,
      title,
      facultyId: assignment ? assignment.facultyId : loginUser,
      subjectId,
      description,
      dueDate: dayjs(dueDate).format("YYYY-MM-DD"),
      createdBy: LoginFacultyName,
      createdDate: new Date(),
      modifiedBy: LoginFacultyName,
      modifiedDate: new Date(),
    };

    try {
     
      let res;
      if (assignment) {
        res = await updateAssignmentReq(Data);
      } else {
        res = await saveAssignmentReq(Data);
      }
     
      // Check for success status
      if (res && (res.data === 204 || res.data.status === 201)) {
        const assignmentId = res.data === 204 ? id : res.data.data.id;
        const TypeofUser = "Assignment";
        
        // Check if selected files exist
        if (selectedFile?.assets && selectedFile?.assets.length > 0) {
          const formFiles = selectedFile;
       
          // Upload the selected files
          uploadAttachedFiles({
									  
			   
																   
            id: assignmentId,
            TypeofUser,
            formFiles,
          });
        }
        // Show success alert after saving or updating the assignment
        Alert.alert(
          "Success",
          assignment
            ? "Assignment updated successfully!"
            : "Assignment saved successfully!",
          [
            {
              text: "OK",
              onPress: () => {
                navigation.navigate("Assignments");
              },
            },
          ]
        );
      } else {
        throw new Error("Unexpected response from the server.");
      }
    } catch (error) {
      //console.error("Error in saving/updating assignment:", error);
      setLoginErrMsg(
        error.errorMsg ||
          error.message ||
          "Failed to save/update assignment. Please try again."
      );
    } finally {
      setLoginLoading(false);
      //setLoginErrMsg("");
    }
  };

  //const formattedAssignDate = dayjs(createdDate).format('DD/MM/YYYY');
  const formattedDueDate = dueDate ? dayjs(dueDate).format("DD/MM/YYYY") : "";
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
                    { color: sec ? "black" : "gray" }, // Conditional color for text
                  ]}
                >
                  {sec || "Select section"}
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

          {/*<View style={styles.inputGroup}>
            <Text style={styles.label}>
              Subject <Text style={styles.required}>*</Text>
            </Text>

            {subjectList.length > 0 ? (
              <TouchableOpacity
                style={styles.selectedItem}
                onPress={() => setSubjectModalVisible(true)} // Trigger modal for subject
              >
                <Text
                  style={[
                    styles.selectedText,
                    { color: subjectName ? "black" : "gray" }, // Conditional color for text
                  ]}
                >
                  {subjectName || "Select subject"}
                </Text>
              </TouchableOpacity>
            ) : (
              <Text style={styles.noSectionText}>No subjects available</Text>
            )}

          
            <Modal
              transparent={true}
              animationType="slide"
              visible={subjectModalVisible}
              onRequestClose={() => setSubjectModalVisible(false)}
            >
              <TouchableOpacity
                style={styles.modalBackground}
                activeOpacity={1}
                onPressOut={() => setSubjectModalVisible(false)} // Close modal when clicked outside
              >
                <View style={styles.modalContainerWrapper}>
                  <View style={styles.modalContainer}>
                    <ScrollView>
                      <Text
                        style={{ color: "gray", fontSize: 16, padding: 10 }}
                      >
                        Select subject
                      </Text>
                      <FlatList
                        data={sortedSubjectList}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={({ item }) => (
                          <TouchableOpacity
                            style={styles.dropdownItem}
                            onPress={() => {
                              setSubjectName(item.subjectName); // Set subject name
                              setSubjectId(item.id); // Set subject ID
                              setSubjectModalVisible(false); // Close modal
                            }}
                          >
                            <Text style={styles.itemText}>
                              {item.subjectName}
                            </Text>
                          </TouchableOpacity>
                        )}
                      />
                    </ScrollView>
                  </View>
                </View>
              </TouchableOpacity>
            </Modal>
          </View>*/}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Subject <Text style={styles.required}>*</Text>
            </Text>
            {subjectList.length > 0 ? (
              <TouchableOpacity
                style={styles.selectedItem}
                onPress={() => setSubjectModalVisible(true)} 
              >
                <Text
                  style={[
                    styles.selectedText,
                    { color: subjectName ? "black" : "gray" }, 
                  ]}
                >
                  {subjectName && subjectCode
                    ? `${subjectName} - ${subjectCode}`
                    : "Select subject"}
                </Text>
              </TouchableOpacity>
            ) : (
              <Text style={styles.noSectionText}>No subjects available</Text>
            )}

            {/* Modal for Subject Dropdown */}
            <Modal
              transparent={true}
              animationType="slide"
              visible={subjectModalVisible}
              onRequestClose={() => setSubjectModalVisible(false)}
            >
              <TouchableOpacity
                style={styles.modalBackground}
                activeOpacity={1}
                onPressOut={() => setSubjectModalVisible(false)}
              >
                <View style={styles.modalContainerWrapper}>
                  <View style={styles.modalContainer}>
                    <ScrollView>
                      <Text
                        style={{ color: "gray", fontSize: 16, padding: 10 }}
                      >
                        Select subject
                      </Text>
                      {sortedSubjectList.map((subject) => (
                        <TouchableOpacity
                          key={subject.id}
                          style={styles.dropdownItem}
                          onPress={() => {
                            setSubjectName(subject.subjectName);
                            setSubjectId(subject.id); 
                            setSubjectCode(subject.subjectCode);
                            setSubjectModalVisible(false); 
                            
                          }}
                        >
                          <Text style={styles.itemText}>
                            {subject.subjectName} - {subject.subjectCode}{" "}
                            {/* Display subject with code */}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                    {/*<TouchableOpacity
            style={styles.closeButton}
            onPress={() => setSubjectModalVisible(false)}
          >
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>*/}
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
              Due Date <Text style={styles.required}>*</Text>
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
            {selectedFile.assets[0].fileName || selectedFile.assets[0].name}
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
            {assignment ? (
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
                  onPress={() => navigation.navigate("Assignments")}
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
                  onPress={() => navigation.navigate("Assignments")}
                >
                  <Text style={styles.buttonText}>Cancel</Text>
                </TouchableOpacity>
              </>
            )}
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={dueDate || new Date()}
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
  /*datePicker: {
    width: "100%",
    marginVertical: 10,
  },*/
  /* pickerContainer: {
    borderWidth: 1,
    borderColor: "#ced4da", // Change to your desired border color
    borderRadius: 4, // Optional: rounds the corners of the border
    overflow: "hidden",
    // height: 50, // Ensures the border-radius works properly
  },*/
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

export default AddAssignment;
