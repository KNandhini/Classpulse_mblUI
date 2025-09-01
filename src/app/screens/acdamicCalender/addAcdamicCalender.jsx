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
import { InsertAcademicCalender } from "../../../api/acdamicapi/acdemicCalender";
const AddAcdamicCalender = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const [AcademicActivity, setAcademicActivity] = useState("");
  const [year, setyear] = useState("");
  const [Sem, setSem] = useState("");
  const [StartDate, setStartDate] = useState("");
  const [EndDate, setEndDate] = useState(0);
  const [yearModalVisible, setYearModalVisible] = useState(false);
  const [semesterModalVisible, setSemesterModalVisible] = useState(false);
  const [showYearPicker, setshowYearPicker] = useState(false);
  const [LoginFacultyName, setloginFacultyName] = useState("");
  const semesters = [
    { label: "Odd", value: "Odd" },
    { label: "Even", value: "Even" },
  ];

  const years = [
    { label: "1st Year", value: 1 },
    { label: "2nd Year", value: 2 },
    { label: "3rd Year", value: 3 },
  ];
    const [loginErrMsg, setLoginErrMsg] = useState("");
    const [loginLoading, setLoginLoading] = useState(false);
  const [editLoading, seteditLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
    const [selectedYears, setSelectedYears] = useState([]);
  const formattedStartDate = StartDate
    ? dayjs(StartDate).format("DD/MM/YYYY")
    : "";
  const formattedEndDate = EndDate ? dayjs(EndDate).format("DD/MM/YYYY") : "";
  const handleDateChange = (event, selectedDate) => {
 
    setShowDatePicker(false); // Close date picker when a date is selected
    if (selectedDate) {
      setEndDate(new Date(selectedDate)); // Update dueDate state
    }
  };
  const handleStartDateChange = (event, selectedDate) => {
 
    setShowStartDatePicker(false); // Close date picker when a date is selected
    if (selectedDate) {
      setStartDate(new Date(selectedDate)); // Update dueDate state
    }
  };
  useEffect(() => {
    const getRoleName = async () => {
      const storedRoleName = await AsyncStorage.getItem("roleName");
      const Name = await AsyncStorage.getItem("username");
      setloginFacultyName(Name);
    };

    getRoleName();
  }, []);
  // Show date picker on click
  const showDatePickerHandler = () => {
    setShowDatePicker(true);
  };
  const toggleYear = (yearId) => {
    setSelectedYears((prevSelected) => {
      if (prevSelected.includes(yearId)) {
        return prevSelected.filter((id) => id !== yearId);
      } else {
        return [...prevSelected, yearId];
      }
    });
  };
  
  const renderSelectedYears = () => {
    if (!Array.isArray(selectedYears)) {
      return null;
    }
  
    return (
      <View style={styles.selectedItemsContainer}>
        {selectedYears.map((yearId) => {
          const selectedYear = years.find((year) => year.value === yearId);
          return (
            selectedYear && (
              <View key={yearId} style={styles.tag}>
                <Text style={styles.tagText}>{selectedYear.label}</Text>
                <TouchableOpacity onPress={() => toggleYear(yearId)}>
                  <Text style={styles.removeTagText}>✖</Text>
                </TouchableOpacity>
              </View>
            )
          );
        })}
      </View>
    );
  };
    const handleSemesterChange = (selectedSemester) => {
        setSem(selectedSemester);
        
        
      };
      const handleSubmit = async () => {
        
    
        if (
          !AcademicActivity ||

          !StartDate ||
          !EndDate ||
          !selectedYears.length ||
          !Sem 
          
          //!hours
        ) {
          setLoginErrMsg("Please fill in all mandatory fields.");
          return;
        }
        /* if (!isSubmitPressed) {
          setLoginErrMsg("Ensure that the submit button is clicked.");
          return;
        }*/
    
        setLoginErrMsg("");
        setLoginLoading(true);
    
       const Data = {
       
             //id: assignment ? assignment.id : 0,
             academicActivities:AcademicActivity,
             sem:Sem,
             year:selectedYears.join(","),
             startDate:StartDate,
             endDate:EndDate,            
             createdBy: LoginFacultyName,
             createdDate: new Date(),
             modifiedBy: LoginFacultyName,
             modifiedDate: new Date(),
           };
       
           try {
            
             let res;
            
               res = await InsertAcademicCalender(Data);
             
            
             // Check for success status
             
               // Show success alert after saving or updating the assignment
               Alert.alert(
                 "Success",
                 "Acdemiccalender saved successfully!",
                 [
                   {
                     text: "OK",
                     onPress: () => {
                       navigation.navigate("AcademicCalender");
                     },
                   },
                 ]
               );
             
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
  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.backgroundcard}>
          {editLoading && <ActivityIndicator size="large" color="#7292CF" />}

         

          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Academic Activity <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              value={AcademicActivity}
              onChangeText={setAcademicActivity}
              placeholder="Enter Academic Activity "
              maxLength={50}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Year <Text style={styles.required}>*</Text>
            </Text>
            {/*{years.length > 0 ? (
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
            </Modal>*/}
           <View style={styles.pickerContainer}>
    <TouchableOpacity
      onPress={() => setshowYearPicker((prev) => !prev)}
      style={styles.pickerButton}
    >
      <Text style={styles.pickerText}>
        {years.length > 0
          ? selectedYears.length > 0
            ? `Selected ${selectedYears.length} Year(s)`
            : "Select Year"
          : "No Year available"}
      </Text>
    </TouchableOpacity>

    {showYearPicker && (
      <FlatList
        data={years}
        keyExtractor={(item) => item.value.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => toggleYear(item.value)}
            style={styles.option}
          >
            <Text style={styles.optionText}>{item.label}</Text>
            {selectedYears.includes(item.value) && (
              <Text style={styles.checkMark}>✓</Text>
            )}
          </TouchableOpacity>
        )}
      />
    )}

    {renderSelectedYears()}
  </View>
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
                    { color: Sem ? "black" : "gray" }, // Conditional color for text
                  ]}
                >
                  {Sem || "Select semester"}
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
              Start Date <Text style={styles.required}>*</Text>
            </Text>
            <TouchableOpacity onPress={() => setShowStartDatePicker(true)}>
              <TextInput
                style={styles.input}
                value={formattedStartDate}
                editable={false}
                pointerEvents="none"
                placeholder="Select date"
              />
            </TouchableOpacity>
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              End Date <Text style={styles.required}>*</Text>
            </Text>
            <TouchableOpacity onPress={() => setShowDatePicker(true)}>
              <TextInput
                style={styles.input}
                value={formattedEndDate}
                editable={false}
                pointerEvents="none"
                placeholder="Select date"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.buttonContainer}>
            {/*{departmentEvent ? (*/}
              <>
                <TouchableOpacity
                  style={styles.button}
                 onPress={handleSubmit}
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
                  onPress={() => navigation.navigate("AcademicCalender")}
                >
                  <Text style={styles.buttonText}>Cancel</Text>
                </TouchableOpacity>
              </>
            {/*) : (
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
            )}*/}
          </View>

          {showStartDatePicker && (
            <DateTimePicker
              value={StartDate || new Date()}
              mode="date"
              display="default"
              onChange={handleStartDateChange}
              minimumDate={new Date()}
            />
            
          )}
          {showDatePicker && (
            <DateTimePicker
              value={EndDate || new Date()}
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
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ced4da",
    borderRadius: 4,
    overflow: "hidden",
  },
  pickerButton: {
    //borderWidth: 1,
    //borderColor: '#ced4da',
    padding: 15,
    borderRadius: 5,
    backgroundColor: "white",
  },
  pickerText: {
    fontSize: 16,
    color: "gray",
  },
  selectedItemsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10,
  },
  tag: {
    backgroundColor: "white",
    borderColor: "#ced4da",
    borderWidth: 1,
    borderRadius: 20,
    padding: 10,
    margin: 10,
    flexDirection: "row",
    alignItems: "center",
    //marginBottom:5,
  },
  tagText: {
    marginRight: 5,
  },
  removeTagText: {
    color: "red",
    fontWeight: "bold",
  },
  option: {
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  optionText: {
    fontSize: 16,
  },
  checkMark: {
    color: "green",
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

export default AddAcdamicCalender;
