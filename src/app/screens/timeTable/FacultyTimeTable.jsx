import DateTimePicker from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";
import { useNavigation, useRoute } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator, ScrollView,
  StatusBar, StyleSheet, Text, TouchableOpacity, View
} from "react-native";
//import Icon from "react-native-vector-icons/MaterialIcons";
import { MaterialIcons } from '@expo/vector-icons';

import { publicAxios } from "../../../api/config";
import { ApiKey } from "../../../api/endpoint";



const  FacultyTimeTable=()=> {
    const route = useRoute();
    const navigation = useNavigation();
    const [departments, setDepartments] = useState([]);
    const [departmentId, setDepartmentId] = useState(0);
    const [departmentName, setDepartmentName] = useState("");
    const [sem, setSem] = useState("");
  const [year, setYear] = useState(0);
  const [sec, setSec] = useState("");
  const [sections, setSections] = useState([]);
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [editLoading, seteditLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const semesters = [
    { label: "Odd", value: "Odd" },
    { label: "Even", value: "Even" },
  ];

  const years = [
    { label: 1, value: 1 },
    { label: 2, value: 2 },
    { label: 3, value: 3 },
  ];
  let mapDataWithKeys = (data) => {
    return data.map((item, index) => ({
      key: index, // Use index as a key
      label: item,
      value: item,
    }));
  };

  useEffect(() => {
   
    const fetchDropdownData = async () => {
      seteditLoading(true);
      try {
         

        const [departmentsRes] = await Promise.all([
          publicAxios.get(`${ApiKey.getAllDepartment}`),
        ]);

        const [departmentsData] = await Promise.all([departmentsRes.data]);

        setDepartments(departmentsData);

       
       
      } catch (error) {
        setLoginErrMsg(error.errorMsg);
      } finally {
        seteditLoading(false); // End loading
      }
    };

    fetchDropdownData();
  }, []);
  const fetchSections = async (deptId, yr, sem) => {
    //seteditLoading(true);
    try {
     
      const body = {
        departmentId: deptId || 0,
        year: yr || 0,
        sem: sem || "",
      };
      const response = await publicAxios.post(`${ApiKey.getAllSection}`, body);
      const filteredData = response.data.filter((item) => item !== ""); // Filter out empty strings if any
      let  mappedOptions = mapDataWithKeys(filteredData);
      // If no sections are available, set a default option
      if (mappedOptions.length === 0) {
        mappedOptions = [
          {
            key: 0,
            label: "No sections available",
            value: "",
          },
        ];
      }
      setSections(mappedOptions);     
    } catch (error) {
      setLoginErrMsg(error.errorMsg);
    } /*finally {
      seteditLoading(false);
    }*/
  };
  // Update sections when departmentId, year, or sem changes
  useEffect(() => {
    if (departmentId && year && sem) {
      fetchSections(departmentId, year, sem);
    }
  }, [departmentId, year, sem]);


  const handleGetTimetable = () => {
    if (!departmentName|| !sem || !year || !sec) {
      setLoginErrMsg("Please fill in all mandatory fields.");
      return;
    }
    setLoginErrMsg("");
    navigation.navigate('TimeTable', {
      department: departmentId,
      year: year,
      semester: sem,
      section: sec
    });

  };
  return (
    <View style={styles.wrapper}>
    <StatusBar barStyle="light-content" />
    <ScrollView contentContainerStyle={styles.container}>
      
      <View style={styles.backgroundcard}>
        {editLoading && (
          <ActivityIndicator
            size="large"
            color="#7292CF"
            style={styles.loadingIndicator}
          />
        )}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            <Text style={styles.required}>*</Text>Department
          </Text>
          <Picker
            selectedValue={departmentName}
            onValueChange={(value) => {
              const selectedDepartment = departments.find(
                (dept) => dept.name === value
              );
              setDepartmentId(selectedDepartment ? selectedDepartment.id : 0);
              setDepartmentName(value);
            }}
            style={styles.picker}
          >
            <Picker.Item label="Select Department" value="" />
            {departments.map((dept) => (
              <Picker.Item
                key={dept.id}
                label={dept.name}
                value={dept.name}
              />
            ))}
          </Picker>
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            <Text style={styles.required}>*</Text>Year
          </Text>
          <Picker
            selectedValue={year}
            onValueChange={(value) => setYear(parseInt(value, 10))}
            style={styles.picker}
          >
            <Picker.Item label="Select Year" value="" />
            {years.map((yearOption, index) => (
              <Picker.Item
                key={index}
                label={yearOption.label}
                value={yearOption.value}
              />
            ))}
          </Picker>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            <Text style={styles.required}>*</Text>Semester
          </Text>
          <Picker
            selectedValue={sem}
            onValueChange={(value) => setSem(value)}
            style={styles.picker}
          >
            <Picker.Item label="Select Semester" value="" />
            {semesters.map((semester, index) => (
              <Picker.Item
                key={index}
                label={semester.label}
                value={semester.value}
              />
            ))}
          </Picker>
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
          <Text style={styles.required}>*</Text>Section</Text>

          <Picker
            selectedValue={sec}
            onValueChange={(value) => setSec(value)}
            style={styles.picker}
          >
            <Picker.Item label="Select Section" value="" />
            
            {sections.map((section) => (
              <Picker.Item
                key={section.key}
                label={section.label}
                value={section.value}
              />
            ))}
          </Picker>
        </View>

        

        <View style={styles.buttonContainer}>
          
            <>
              <TouchableOpacity
                style={styles.button}
                onPress={handleGetTimetable}
              >
                <Text style={styles.buttonText}>Get TimeTable</Text>
                {loginLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <MaterialIcons
                name="arrow-forward"
                size={24}
                color="white"
                style={styles.icon}
              />
            )}
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("Assignment")}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            </>
          
        </View>

        {showDatePicker && (
          <DateTimePicker
            value={dueDate}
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
  )
}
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
      color: "#555",
    },
    /*input: {
      //borderWidth: 1,
      //borderColor: "#ddd",
      borderRadius: 5,
      padding: 10,
      fontSize: 16,
      color: "black",
    },*/
    
    buttonContainer: {
      //marginTop: 20,
      flexDirection: "row",
      justifyContent: "space-around",
      marginTop: 20,
    },
    backgroundcard: {
      marginTop: -30,
      backgroundColor: "white",
      borderRadius: 20,
      padding: 20,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 5,
      elevation: 5,
      height: "100%",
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
      icon: {
        marginLeft: 20,
        
      },
      picker: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 5,
        height: 50,
       // backgroundColor: "#ced4da",
      },
  });
  
export default FacultyTimeTable
