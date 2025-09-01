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
import { saveFeedbackReq } from "../../../api/feedback/feedback";
const AddFeedback = () => {
  const [departments, setDepartments] = useState([]);
  const [departmentId, setDepartmentId] = useState(0);
  const [departmentName, setDepartmentName] = useState("");
  const [studentName, setStudentName] = useState("");
  const [students, setStudents] = useState([]);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [isStudentSelected, setIsStudentSelected] = useState(false);
  const [description, setDescription] = useState("");
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [id, setId] = useState(0);
  const [loginLoading, setLoginLoading] = useState(false);
  const [SaveLoading, setSaveLoading] = useState(false);
  const [sendWhatsApp, setSendWhatsApp] = useState(false);
  const [FacultyId, setFacultyId] = useState(0);
  const [FacultyName, setFacultyName] = useState("");
  const navigation = useNavigation();
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [departmentModalVisible, setDepartmentModalVisible] = useState(false);
  useEffect(() => {
    const fetchDropdownData = async () => {
      setLoginLoading(true);
      try {
        const Id = await AsyncStorage.getItem("id");
        const Name = await AsyncStorage.getItem("username");
        setFacultyId(Id);
        setFacultyName(Name);
        const [departmentsRes] = await Promise.all([
          publicAxios.get(`${ApiKey.getAllDepartment}`),
        ]);

        const [departmentsData] = await Promise.all([departmentsRes.data]);

        setDepartments(departmentsData);
      } catch (error) {
        setLoginErrMsg(error.errorMsg);
      } finally {
        setLoginLoading(false);
      }
    };

    fetchDropdownData();
  }, []);

  // Fetch students when department changes or studentName updates
  useEffect(() => {
    if (departmentId && studentName) {
      const fetchStudents = async () => {
        try {
          const response = await publicAxios.get(`${ApiKey.getStudentByName}`, {
            params: {
              StudentName: studentName,
              DepartmentId: departmentId,
            },
          });
          setStudents(response.data);
        } catch (error) {
          console.error(error);
        }
      };
      fetchStudents();
    }
  }, [departmentId, studentName]);

  const handleAddStudent = (student) => {
    if (selectedStudents.some((s) => s.studentID === student.studentID)) {
      Alert.alert(
        "Student already selected",
        `${student.studentName} is already selected.`
      );
    } else {
      setSelectedStudents([...selectedStudents, student]);
      setIsStudentSelected(true);
      setStudentName(""); // Clear the input field after adding a student
      setStudents([]); // Hide the student list after a student is selected
    }
  };

  const handleRemoveStudent = (studentId) => {
    setSelectedStudents(
      selectedStudents.filter((student) => student.studentID !== studentId)
    );
    if (selectedStudents.length === 1) {
      setIsStudentSelected(false);
    }
  };

  const handleInputChange = (text) => {
    setStudentName(text);
    setIsStudentSelected(false);
  };
  const handleSave = async () => {
  
    if (!departmentId || selectedStudents.length === 0 || !description) {
      setLoginErrMsg("Please fill in all mandatory fields");
      return;
    }
    const feedbackData = selectedStudents.map((student) => ({
      id: 0,
      facultyId: parseInt(FacultyId, 10),
      studentRollNo: student.studentID,
      feedback: description,
      isReadyToSentWhatsapp: sendWhatsApp,
      createdBy: FacultyName,
      createdDate: new Date().toISOString(),
    }));

    try {
      setSaveLoading(true);
      //const payload = feedbackData.length === 1 ? feedbackData[0] : feedbackData;
      const res = await saveFeedbackReq(feedbackData);

      if (res.data === 201) {

        // Show success message
        Alert.alert("Success", "Feedback saved successfully!", [
          {
            text: "OK",
            onPress: () => navigation.navigate("Feedbacks"),
          },
        ]);
      } else {
        console.log("Unexpected status code:", res.status);
        Alert.alert("Error", "Failed to save feedback. Please try again.");
      }
    } catch (error) {
      setLoginErrMsg(error.errorMsg);
    } finally {
      setSaveLoading(false);
      //setLoginErrMsg("");
    }
  };

  const handleCancel = () => {
    navigation.navigate("Feedbacks");
  };

  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />

      {/* <LinearGradient colors={["#7292CF", "#7292CF"]} style={styles.gradient}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <AntDesign
              name="arrowleft"
              size={24}
              color="white"
              style={{ padding: 8 }}
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}> Add Feedback</Text>
        </View>
      </LinearGradient> */}
      <View style={styles.backgroundcard}>
        {loginLoading && (
          <ActivityIndicator
            size="large"
            color="#7292CF"
            style={styles.loadingIndicator}
          />
        )}
        <ScrollView contentContainerStyle={styles.container}>
          {/*<View style={styles.inputGroup}>
            <Text style={styles.label}>
              Department<Text style={styles.required}>*</Text>
            </Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={departmentName}
                onValueChange={(value) => {
                  const selectedDepartment = departments.find(
                    (dept) => dept.name === value
                  );
                  setDepartmentId(
                    selectedDepartment ? selectedDepartment.id : 0
                  );
                  setDepartmentName(value);
                }}

                style={styles.picker}
              >
                <Picker.Item
                  label="Select department"
                  value=""
                  style={styles.pickerItemStyle}
                />
                {departments.map((dept) => (
                  <Picker.Item
                    key={dept.id}
                    label={dept.name}
                    value={dept.name}
                    style={styles.pickerItemStyle}
                  />
                ))}
              </Picker>
            </View>
          </View>*/}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Department <Text style={styles.required}>*</Text>
            </Text>
            {departments.length > 0 ? (
              <TouchableOpacity
                style={styles.selectedItem}
                onPress={() => setDepartmentModalVisible(true)} // Show modal on press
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
              <Text style={styles.noSectionText}>No department available</Text> // Handle no departments case
            )}

            {/* Modal for Department Dropdown */}
            <Modal
              transparent={true}
              animationType="slide"
              visible={departmentModalVisible}
              onRequestClose={() => setDepartmentModalVisible(false)} // Close modal on back press
            >
              <TouchableOpacity
                style={styles.modalBackground} // Full-screen touchable for outside click
                activeOpacity={1} // Ensure only outside touches trigger the close
                onPressOut={() => setDepartmentModalVisible(false)} // Close on outside press
              >
                <View style={styles.modalContainerWrapper}>
                  <View style={styles.modalContainer}>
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
                            // Update department name and ID
                            setDepartmentName(department.name); // Set department name
                            setDepartmentId(department.id); // Set department ID

                            // Clear selected students and reset states when a new department is selected
                            setSelectedStudents([]); // Reset selected students
                            setIsStudentSelected(false); // Reset selection state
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

          <View style={styles.studentList}>
            <Text style={styles.label}>
              Select Students <Text style={styles.required}>*</Text>
            </Text>

            <TextInput
              placeholder="Type student name"
              value={studentName}
              onChangeText={handleInputChange}
              style={styles.input}
            />
            {!isStudentSelected && students.length > 0 && (
              <FlatList
                data={students}
                keyExtractor={(item) =>
                  item?.studentID
                    ? item.studentID.toString()
                    : Math.random().toString()
                }
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.studentItem}
                    onPress={() => handleAddStudent(item)}
                  >
                    <Text>{`${item.studentName} : ${item.studentID}`}</Text>
                  </TouchableOpacity>
                )}
              />
            )}

            <View style={styles.selectedStudentsContainer}>
              {selectedStudents.map((student) => (
                <View key={student.studentID} style={styles.selectedStudentTag}>
                  <Text>{`${student.studentName} : ${student.studentID}`}</Text>
                  <TouchableOpacity
                    onPress={() => handleRemoveStudent(student.studentID)}
                  >
                    <Text style={styles.removeText}>X</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>

          <Text style={styles.label}>
            Description <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            multiline
            //numberOfLines={3}
            placeholder="Enter  description"
            value={description}
            onChangeText={setDescription}
            maxLength={1000}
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
          {/* <View
            style={[
              styles.checkboxGroup,
            
            ]}
          >
            <CheckBox
              value={sendWhatsApp}
              onValueChange={(value) => setSendWhatsApp(value)}
            />
           <Text style={[styles.label, { marginLeft: 10 },{alignItems:"center"}]}>Send as WhatsApp:</Text>
          </View>*/}

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={handleSave}>
              <Text style={styles.buttonText}>Save</Text>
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
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 5,
  },
  /*picker: {
    height: 50,
    width: "100%", // Ensures full width of the dropdown container
  },*/
  /*pickerItemStyle: {
    fontSize: 16,
    flexWrap: "wrap",
    width: "100%", // Makes sure the picker item takes the full width
    lineHeight: 24, // Adjust line height for better readability
    textAlign: "left", // Ensures left alignment of multiline text
  },

  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
  },*/
  /*picker: {
    height: 50,
  },
  pickerItemStyle: {
    fontSize: 16,
  },*/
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
  selectedStudentsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10,
  },
  selectedStudentTag: {
    flexDirection: "row",
    alignItems: "center",
    padding: 5,
    margin: 5,
    backgroundColor: "white",
    borderRadius: 15,
    //backgroundColor: "white",
    borderColor: "#ced4da",
    borderWidth: 1,
  },
  studentItem: {
    padding: 10,
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
  },
  studentList: {
    position: "relative",
  },
  /*studentList: {
    marginBottom: 4,  // Reduced bottom margin
  },
  studentItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  selectedStudentsContainer: {
    marginBottom: 8,  // Adjust this to reduce the gap further
  },
  selectedStudentTag: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },*/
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

  selectedItem: {
    //padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    width: "100%",
  },
  selectedText: {
    fontSize: 16,
    color: "black",
    padding: 15,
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
  dropdownItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  itemText: {
    fontSize: 16,
    flexWrap: "wrap",
    // Allows text to wrap in multiple lines
  },
  
  attachbutton: {
    backgroundColor: "#7292CF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    alignItems: "center",
    marginTop:15,
  },
 /* fileNameText: {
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
  },*/
});

export default AddFeedback;
