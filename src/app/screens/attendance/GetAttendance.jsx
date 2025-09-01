import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  ActivityIndicator,
  Modal,
  FlatList,
  TextInput,
  Alert,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { publicAxios } from "../../../api/config";
import { ApiKey } from "../../../api/endpoint";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRoute, useNavigation } from "@react-navigation/native";
import { TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { AntDesign } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
//import MultiSelect from "react-native-multiple-select";
import dayjs from 'dayjs';

import { setHours } from "date-fns";
import { fetchAttendanceData } from "../../../api/attendanceapi/attendance";
import { useDispatch } from "react-redux";
import { setAttendanceData } from "../../redux/slices/attendanceslice";
const GetAttendance = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { attendance } = route.params || {}; // Default to empty object if undefined
  const dispatch = useDispatch();
  // State variables
  const [departments, setDepartments] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [departmentId, setDepartmentId] = useState(0);
  const [departmentName, setDepartmentName] = useState("");
  const [departmentCode, setDepartmentCode] = useState("");
  const [year, setYear] = useState(0);
  const [sem, setSem] = useState("");
  const [sections, setSections] = useState([]);
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginUser, setloginUser] = useState("");
  const [subjectId, setSubjectId] = useState(0);
  const [subjectName, setSubjectName] = useState("");
  const [subjectList, setSubjectList] = useState([]);
  const [sec, setSec] = useState("");
  const [subjectCode, setSubjectCode] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("");
  const [BatchList, setBatchList] = useState([]);
  const [selectedBatchName, setSelectedBatchName] = useState(""); // To store selected batch name
  const [selectedBatchId, setSelectedBatchId] = useState(""); // To store selected batch ID
  const [batchCode, setBatchCode] = useState(""); // To store selected batch code
  const [selectedHours, setSelectedHours] = useState([]);
  const [editLoading, setEditLoading] = useState(false);
  // const [selectedHour, setSelectedHour] = useState(""); // Default selected value
  const [attendanceDate, setAttendanceDate] = useState("");
  const [dueDate, setDueDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  // const [currentDateType, setCurrentDateType] = useState("");
  const [departmentModalVisible, setDepartmentModalVisible] = useState(false);
  const [yearModalVisible, setYearModalVisible] = useState(false);
  const [semModalVisible, setSemModalVisible] = useState(false);
  const [sectionModalVisible, setSectionModalVisible] = useState(false);
  const [subjectModalVisible, setSubjectModalVisible] = useState(false); // For Subject Modal
  const [selectedItems, setSelectedItems] = useState([]);
  const [showPicker, setShowPicker] = useState(false);
  const [showHourPicker, setShowHourPicker] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  // const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setAttendanceDate(selectedDate);
      // setSubjectName("");
      setSelectedHours("");
    }
  };

  const showDatePickerHandler = () => {
    //setCurrentDateType(dateType);
    setShowDatePicker(true);
  };
  const years = [
    { label: "1st Year", value: 1 },
    { label: "2nd Year", value: 2 },
    { label: "3rd Year", value: 3 },
  ];
  const semesters = [
    { label: "Odd", value: "Odd" },
    { label: "Even", value: "Even" },
  ];
  const hours = [
    { id: "1", name: "Hour 1" },
    { id: "2", name: "Hour 2" },
    { id: "3", name: "Hour 3" },
    { id: "4", name: "Hour 4" },
    { id: "5", name: "Hour 5" },
    { id: "6", name: "Hour 6" },
    { id: "7", name: "Hour 7" },
    { id: "8", name: "Hour 8" },
    { id: "9", name: "Hour 9" },
  ];
  /*const getDepartmentFromStorage = async () => {
    try {
      const storedDepartmentName = await AsyncStorage.getItem('departmentName');
      const storedDepartmentId = await AsyncStorage.getItem('departmentId');
      if (storedDepartmentName && storedDepartmentId) {
        setDepartmentName(storedDepartmentName);
        setDepartmentId(storedDepartmentId);
      }
    } catch (error) {
      console.error('Failed to load department from storage:', error);
    }
  };*/
  const mapDataWithKeys = (data) => {
    return data.map((item, index) => ({
      key: index,
      label: item,
      value: item,
    }));
  };

  useEffect(() => {
    const fetchDropdownData = async () => {
      setEditLoading(true);
      try {
        const userId = await AsyncStorage.getItem("id");
        const storedDepartmentName = await AsyncStorage.getItem(
          "departmentName"
        );
        const storedDepartmentId = await AsyncStorage.getItem("departmentId");
        if (storedDepartmentName && storedDepartmentId) {
          setDepartmentName(storedDepartmentName);
          setDepartmentId(parseInt(storedDepartmentId,10));
        }
        setloginUser(userId);
        const [departmentsRes] = await Promise.all([
          publicAxios.get(`${ApiKey.getAllDepartment}`),
        ]);

        setDepartments(departmentsRes.data);
      } catch (error) {
        setLoginErrMsg(error.message || "An error occurred.");
      } finally {
        setEditLoading(false);
      }
    };

    fetchDropdownData();
  }, [attendance]);

  useEffect(() => {
    if (departmentId && year && sem && sec) {
      fetchBatchDetails(departmentId, year, sem, sec);
    }
  }, [departmentId, year, sem, sec]);

  useEffect(() => {
    fetchSubjects();
  }, [selectedBatch]);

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
      /*if (mappedOptions.length === 0) {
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

  // Batch
  const fetchBatchDetails = async (departmentId, year, semester, section) => {
    try {
     
      const response = await publicAxios.get(`${ApiKey.getallbatch}`);
      const filteredBatches = response.data.filter(
        (batch) =>
          batch.year === year &&
          batch.sem === semester &&
          batch.deptSection === section &&
          batch.departmentId === departmentId
      );
      setBatchList(filteredBatches);
      setSelectedBatch(filteredBatches[0]?.batchName || null);
    } catch (error) {
      setLoginErrMsg(error.errorMsg);
    }
  };

  const fetchSubjects = async () => {
    if (departmentId && year && sem && sec && selectedBatch) {
      try {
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

        //console.log("Fetched Subjects:", response.data);
        setSubjectList(response.data);
      } catch (error) {
        setLoginErrMsg(error.errorMsg);
      }
    }
  };

  const formattedDueDate = dayjs(attendanceDate).format("DD/MM/YYYY");

  /*const handleDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || attendanceDate;
    setShowDatePicker(false);
    setAttendanceDate(currentDate);
  };

  const showDatePickerHandler = () => {
    setShowDatePicker(true);
  };*/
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
    setBatchList([]);
    setSelectedBatch("");
    setSelectedItems([]);
    setSubjectName("");
    setSubjectList([]);
    setAttendanceDate("");
    setSelectedHours("");
  };
  const handleYearChange = (selectedYear) => {
    setYear(selectedYear);
    setSem("");
    setSec("");
    setSections([]);
    setBatchList([]);
    setSelectedBatch("");
    setSelectedItems([]);
    setSubjectName("");
    setSubjectList([]);
    setAttendanceDate("");
    setSelectedHours("");
  };
  const handleSemesterChange = (selectedSemester) => {
    setSem(selectedSemester);
    setSec("");
    setBatchList([]);
    setSections([]);
    setSelectedBatch("");
    setSelectedItems([]);
    setSubjectName("");
    setSubjectList([]);
    setAttendanceDate("");
    setSelectedHours("");
  };
  const handleSectionChange = (selectedSection) => {
    setSec(selectedSection);
    // setBatchList([]);
    setSelectedBatch("");
    setSelectedItems([]);
    setSubjectName("");
    setSubjectList([]);
    setAttendanceDate("");
    setSelectedHours("");
  };

  //const [isMultiSelectVisible, setIsMultiSelectVisible] = useState(false);

  const onSelectedItemsChange = (selectedItems) => {
    if (Array.isArray(selectedItems)) {
      setSelectedItems(selectedItems); // Always update with an array
    }
    //setSelectedItems(selectedItems);
    setSubjectName("");
    setAttendanceDate("");
    setSelectedHours("");
  };

  const onSelectedHoursChange = (hoursItems) => {
    if (Array.isArray(hoursItems) && hoursItems.length <= 4) {
      setSelectedHours(hoursItems); // Always update with an array
    }
  };

  const handleSubmit = async () => {
    //setIsSubmitPressed(true);
    // Validate mandatory fields

    if (
      !departmentName ||
      !sem ||
      !year ||
      !sec ||
      !selectedHours.length ||
      !selectedItems.length ||
      !subjectName ||
      !attendanceDate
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

    try {
      const selectedBatchNames = selectedItems
        .map((batchId) => {
          const batch = BatchList.find((b) => b.batchId === batchId);
          return batch ? batch.batchName : ""; // Get batch name or empty string if not found
        })
        .filter((name) => name !== "") // Remove empty names
        .join(",");

      // Convert selected hours to comma-separated string
      const selectedHoursStr = Array.isArray(selectedHours)
        ? selectedHours.join(",")
        : "";
      const attendanceDateFormatted = new Date(attendanceDate)
        .toISOString()
        .split("T")[0]; // Formats to 'YYYY-MM-DD'
      const additionalData = await fetchAttendanceData({
        departmentId,
        sem,
        year,
        sec,
        selectedBatchNames,
        selectedHoursStr,
        attendanceDate: attendanceDateFormatted,
        subjectCode,
      });

      if (additionalData.data && additionalData.data.length > 0) {
        // Dispatch the data to Redux store
        dispatch(setAttendanceData(additionalData.data));

        // Navigate to the new page
        navigation.navigate("AddAttendance", {
          selectedHoursStr,
          subjectCode,
          attendanceDateFormatted,
        });
        setLoginErrMsg("");
      } else {
        setLoginErrMsg("No data found.");
      }
    } catch (error) {
      console.error("Error in saving/updating assignment:", error);
      setLoginErrMsg(error.message || "Please try again.");
    } finally {
      setLoginLoading(false);
      //setLoginErrMsg("");
    }
  };
  const toggleItem = (itemId) => {
    /*setSelectedItems((prevSelected) =>
      prevSelected.includes(itemId)
        ? prevSelected.filter((id) => id !== itemId)
        : [...prevSelected, itemId]
    );*/
    setSelectedItems((prevSelected) => {
      const newSelectedItems = prevSelected.includes(itemId)
        ? prevSelected.filter((id) => id !== itemId)
        : [...prevSelected, itemId];

      // Clear subject name, list, date, and hours whenever selection changes
      if (newSelectedItems.length !== prevSelected.length) {
        setSubjectName("");
        //setSubjectList("");
        setAttendanceDate("");
        setSelectedHours("");
      }
      setShowPicker(false);
      return newSelectedItems;
    });
  };
  const renderSelectedItems = () => {
    return (
      <View style={styles.selectedItemsContainer}>
        {selectedItems.map((itemId) => {
          const selectedItem = BatchList.find(
            (batch) => batch.batchId === itemId
          );
          return (
            selectedItem && (
              <View key={itemId} style={styles.tag}>
                <Text style={styles.tagText}>{selectedItem.batchName}</Text>
                <TouchableOpacity onPress={() => toggleItem(itemId)}>
                  <Text style={styles.removeTagText}>✖</Text>
                </TouchableOpacity>
              </View>
            )
          );
        })}
      </View>
    );
  };
  const toggleHour = (hourId) => {
    setSelectedHours((prevSelected) => {
      // If hour is already selected, deselect it
      if (prevSelected.includes(hourId)) {
        const newSelectedHours = prevSelected.filter((id) => id !== hourId);

        // Clear related states if selection changes
        /*if (newSelectedHours.length !== prevSelected.length) {
          setSubjectName("");
          setAttendanceDate("");
        }*/

        setShowHourPicker(false);
        return newSelectedHours;
      }

      // If less than 4 hours are selected, allow adding a new one
      if (prevSelected.length < 4) {
        const newSelectedHours = [...prevSelected, hourId];

        setShowHourPicker(false);
        return newSelectedHours;
      } else {
        // If 4 hours are already selected, show an alert
        Alert.alert("Limit Reached", "You can select up to 4 hours only.");
        return prevSelected;
      }
    });
  };

  const renderSelectedHours = () => {
    // Ensure selectedHours is an array before mapping
    if (!Array.isArray(selectedHours)) {
      return null; // Avoid rendering if it's not an array
    }

    return (
      <View style={styles.selectedItemsContainer}>
        {selectedHours.map((hourId) => {
          const selectedHour = hours.find((hour) => hour.id === hourId);
          return (
            selectedHour && (
              <View key={hourId} style={styles.tag}>
                <Text style={styles.tagText}>{selectedHour.name}</Text>
                <TouchableOpacity onPress={() => toggleHour(hourId)}>
                  <Text style={styles.removeTagText}>✖</Text>
                </TouchableOpacity>
              </View>
            )
          );
        })}
      </View>
    );
  };
  const [selectedBatches, setSelectedBatches] = useState([]);
  const toggleBatchSelection = (batch) => {
    if (selectedBatches.includes(batch.batchId)) {
      // If already selected, remove it
      setSelectedBatches(selectedBatches.filter((id) => id !== batch.batchId));
    } else {
      // Otherwise, add it to the selection
      setSelectedBatches([...selectedBatches, batch.batchId]);
    }
  };
  /*const [selectedBatches, setSelectedBatches] = useState([]);
  const toggleBatchSelection = (batchId) => {
    if (selectedBatches.includes(batchId)) {
      setSelectedBatches((prev) => prev.filter((id) => id !== batchId));
    } else {
      setSelectedBatches((prev) => [...prev, batchId]);
    }
  };
  const renderSelectedBatches = () => {
    /*return selectedBatches.length > 0
      ? `Selected ${selectedBatches.batchName} batches`
      : 'Select Batches';*/
  /*if (selectedBatches.length > 0) {
      const selectedBatchNames = selectedBatches
        .map((id) => {
          const batch = BatchList.find((batch) => batch.batchId === id);
          return batch ? batch.batchName : null;
        })
        .filter((name) => name !== null); // Filter out any null values

      return ` ${selectedBatchNames.join(", ")} `;
    }
    return "Select Batches";
  };*/

  const filteredBatchList = BatchList.filter(
    (item) => !selectedItems.includes(item.batchId)
  );
  /*React.useEffect(() => {
    if (selectedItems.length > 0) {
      setShowPicker(true);
    }
  }, [selectedItems]);*/
  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.backgroundcard}>
          {editLoading && <ActivityIndicator size="large" color="#7292CF" />}
          {/* Department Dropdown */}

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
                      {/* <FlatList
                        data={departments}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={({ item }) => (
                          <TouchableOpacity
                            style={styles.dropdownItem}
                            onPress={() => {
                              // setDepartmentName(item.name); // Update department name
                              // setDepartmentId(item.id); // Update department ID
                              handleDepartmentChange(item.name, item.id);
                              setDepartmentModalVisible(false); // Close modal
                              //setYear(0);
                            }}
                          >
                            <Text style={styles.itemText}>{item.name}</Text>
                          </TouchableOpacity>
                        )}/>*/}

                      {departments.map((department) => (
                        <TouchableOpacity
                          key={department.id}
                          style={styles.dropdownItem}
                          onPress={() => {
                            //setDepartmentName(department.name); // Set department name
                            //setDepartmentId(department.id); // Set department ID
                            handleDepartmentChange(department.name, department.id);
                            setDepartmentModalVisible(false); // Close modal
                          }}
                        >
                          <Text style={styles.itemText}>{department.name}</Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                    {/*<TouchableOpacity
                    style={styles.closeButton}
                    onPress={() => setDepartmentModalVisible(false)}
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
              Year <Text style={styles.required}>*</Text>
            </Text>

            {years.length > 0 ? (
              <TouchableOpacity
                style={styles.selectedItem}
                onPress={() => setYearModalVisible(true)} // Trigger modal for year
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
                      {years.map((yearOption, index) => (
                        <TouchableOpacity
                          key={index}
                          style={styles.dropdownItem}
                          onPress={() => {
                            handleYearChange(yearOption.value);
                            setYearModalVisible(false);
                          }}
                        >
                          <Text style={styles.itemText}>
                            {yearOption.label}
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
              Semester <Text style={styles.required}>*</Text>
            </Text>
            {semesters.length > 0 ? (
              <TouchableOpacity
                style={styles.selectedItem}
                onPress={() => setSemModalVisible(true)} // Trigger modal for semester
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
              visible={semModalVisible}
              onRequestClose={() => setSemModalVisible(false)}
            >
              <TouchableOpacity
                style={styles.modalBackground}
                activeOpacity={1}
                onPressOut={() => setSemModalVisible(false)}
              >
                <View style={styles.modalContainerWrapper}>
                  <View style={styles.modalContainer}>
                    <ScrollView>
                      <Text
                        style={{ color: "gray", fontSize: 16, padding: 10 }}
                      >
                        Select semester
                      </Text>
                      {semesters.map((semester, index) => (
                        <TouchableOpacity
                          key={index}
                          style={styles.dropdownItem}
                          onPress={() => {
                            handleSemesterChange(semester.value);
                            setSemModalVisible(false);
                          }}
                        >
                          <Text style={styles.itemText}>{semester.label}</Text>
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

          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Batch <Text style={styles.required}>*</Text>
            </Text>

            <View style={styles.pickerContainer}>
              <TouchableOpacity
                onPress={() => {
                  // Toggle the visibility of the picker
                  setShowPicker((prev) => !prev);
                  // If there are selected items, show the picker
                  if (selectedItems.length > 0) {
                    setShowPicker(true);
                  }
                }}
                style={styles.pickerButton}
              >
                <Text style={styles.pickerText}>
                  {BatchList.length > 0
                    ? selectedItems.length > 0
                      ? `Selected ${selectedItems.length} items`
                      : "Select batch"
                    : "No batches available"}
                </Text>
              </TouchableOpacity>

              {showPicker && (
                <>
                  <FlatList
                    data={filteredBatchList}
                    keyExtractor={(item) => item.batchId}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        onPress={() => toggleItem(item.batchId)}
                        style={styles.option}
                      >
                        <Text style={styles.optionText}>{item.batchName}</Text>
                        {selectedItems.includes(item.batchId) && (
                          <Text style={styles.checkMark}>✓</Text>
                        )}
                      </TouchableOpacity>
                    )}
                  />
                </>
              )}
            </View>
            {renderSelectedItems()}
          </View>

          {/* Date Picker */}

          <View style={styles.inputGroup}>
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
                      {subjectList.map((subject) => (
                        <TouchableOpacity
                          key={subject.id}
                          style={styles.dropdownItem}
                          onPress={() => {
                            setSubjectName(subject.subjectName); // Set subject name
                            setSubjectId(subject.id); // Set subject ID
                            setSubjectCode(subject.subjectCode); // Set subject code
                            setSubjectModalVisible(false); // Close modal
                            setSelectedHours(""); // Reset hours
                            setAttendanceDate(""); // Reset attendance date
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
              Date <Text style={styles.required}>*</Text>
            </Text>
            <TouchableOpacity onPress={() => setShowDatePicker(true)}>
              <TextInput
                style={styles.input}
                value={
                  attendanceDate
                    ? dayjs(attendanceDate).format("DD/MM/YYYY")
                    : ""
                }
                editable={false}
                placeholder="Select date"
                /* style={{
                  borderColor: "gray",
                  borderWidth: 1,
                  padding: 10,
                  width: "100%",
                  fontSize: 16,
                  textAlign: "center",
                }}*/
              />
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Hours <Text style={styles.required}>*</Text>
            </Text>

            <View style={styles.pickerContainer}>
              <TouchableOpacity
                onPress={() => {
                  // Toggle the visibility of the hour picker
                  setShowHourPicker((prev) => !prev);
                  // If there are selected hours, show the picker
                  if (selectedHours.length > 0) {
                    setShowHourPicker(true);
                  }
                }}
                style={styles.pickerButton}
              >
                <Text style={styles.pickerText}>
                  {hours.length > 0
                    ? selectedHours.length > 0
                      ? `Selected ${selectedHours.length} hours`
                      : "Select hours"
                    : "No hours available"}
                </Text>
              </TouchableOpacity>

              {showHourPicker && (
                <FlatList
                  data={hours}
                  keyExtractor={(item) => item.id}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      onPress={() => toggleHour(item.id)}
                      style={styles.option}
                    >
                      <Text style={styles.optionText}>{item.name}</Text>
                      {selectedHours.includes(item.id) && (
                        <Text style={styles.checkMark}>✓</Text>
                      )}
                    </TouchableOpacity>
                  )}
                />
              )}
            </View>

            {renderSelectedHours()}
          </View>

          <View style={styles.buttonGroup}>
            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Get Attendance</Text>
              {loginLoading && (
                <View style={{ marginLeft: 10 }}>
                  <ActivityIndicator color="white" />
                </View>
              )}
            </TouchableOpacity>
          </View>
          {showDatePicker && (
            <DateTimePicker
              value={attendanceDate || new Date()} // Initial value
              mode="date" // Choose between 'date', 'time', or 'datetime'
              display="default" // Can be 'default', 'spinner', 'calendar', or 'clock'
              onChange={handleDateChange}
              maximumDate={new Date()} // Callback when the user picks a date
            />
          )}
          {/* Error Message */}
          {loginErrMsg && <Text style={styles.errorText}>{loginErrMsg}</Text>}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  // Add your existing styles here
  wrapper: {
    flex: 1,
  },

  container: {
    // padding: 20,
    flexGrow: 1,
  },
  backgroundcard: {
    flex: 1,
    marginTop: 60,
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
  inputGroup: {
    marginBottom: 15,
    borderColor: "#ddd",
  },
  label: {
    fontSize: 15,
    marginBottom: 5,
    color: "black",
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

  buttonGroup: {
    //flexDirection: "row",
    // justifyContent: "space-between", // Space buttons evenly
    marginTop: 10,
  },
  button: {
    backgroundColor: "#7292CF",
    padding: 10,
    borderRadius: 5,
    //width: "30%", // Adjust width to fit 3 buttons in a row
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
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Semi-transparent background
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
  /*closeButton: {
    marginTop: 10,
    padding: 10,
    backgroundColor: "#7292CF",
    borderRadius: 5,
    alignItems: "center",
  },
  closeButtonText: {
    color: "white",
    fontSize: 16,
  },*/
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ced4da",
    borderRadius: 4,
    overflow: "hidden",
  },

  /*selectText: {
    color: "black",
  },*/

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
  noBatchText: {
    color: "gray",
    //textAlign: 'center',
    padding: 10,
    fontSize: 16,
  },
});

export default GetAttendance;
