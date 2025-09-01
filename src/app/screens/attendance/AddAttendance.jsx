import React, { useState ,useEffect} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setAttendanceData } from '../../redux/slices/attendanceslice';
import { View, Text, FlatList, StyleSheet,ScrollView,TouchableOpacity,   ActivityIndicator,Alert} from 'react-native';
import Checkbox from 'expo-checkbox';
import { UpdateAttendanceData } from '../../../api/attendanceapi/attendance';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRoute, useNavigation } from "@react-navigation/native";
const AddAttendance = ({ route }) => {
  const attendanceData = useSelector((state) => state.attendance.attendanceData);
  const { selectedHoursStr, subjectCode ,attendanceDateFormatted} = route.params;
  const [facultyName, setfacultyName] = useState(null);
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const navigation = useNavigation();
  /*const [selectedItems, setSelectedItems] = useState(
    attendanceData.map(() => true) // All checkboxes selected by default
  );*/
 // const [selectedItems, setSelectedItems] = useState(Array(attendanceData.length).fill(FlatListComponent));

 const [selectedItems, setSelectedItems] = useState(
  attendanceData.map((student) => student.isPresent)
);

 const [headerChecked, setHeaderChecked] = useState(false);

  // Toggle the checkbox for all items when the header checkbox is checked/unchecked
  const toggleHeaderCheckbox = () => {
    const newValue = !headerChecked;
    setHeaderChecked(newValue);
    setSelectedItems(Array(attendanceData.length).fill(newValue));
  };
  const toggleCheckbox = (index) => {
    const updatedItems = [...selectedItems];
    updatedItems[index] = !updatedItems[index];

    setSelectedItems(updatedItems);

    // If any checkbox is unchecked, uncheck the header checkbox
    if (!updatedItems.every(Boolean)) {
      setHeaderChecked(false);
    } else {
      setHeaderChecked(true); // If all checkboxes are checked, check the header checkbox
    }
  };

  /*const toggleCheckbox = (index) => {
    const updatedSelection = [...selectedItems];
    updatedSelection[index] = !updatedSelection[index];
    setSelectedItems(updatedSelection);
  };*/

  useEffect(() => {
    const getUserData = async () => {
    
        //const loginId = await AsyncStorage.getItem("id"); // Get id from AsyncStorage
        let loginUsername = await AsyncStorage.getItem("username"); // Get username from AsyncStorage
    
        setfacultyName(loginUsername);
    };
  
    getUserData();
  }, []);
  const handleSubmit = async () => {
   
    const payload = attendanceData.map((student, index) => ({
      id: student.id, // or 0 if it's a new entry
      batchId: student.batchId,
      studentName: student.studentName,
      subjectName: student.subjectName,
      subjectCode: student.subjectCode,
      rollNo: student.rollNo,
      subjectId: student.subjectId,
      studentId: student.studentId,
      date: attendanceDateFormatted,//student.date, // current date
      isPresent: selectedItems[index], // true/false based on checkbox
      hoursday: 0, // Set your desired value
      hoursdays: selectedHoursStr, // Pass the selected hour string
      createdBy: facultyName, // Modify this accordingly
      createdDate: new Date().toISOString(),
      modifiedBy: facultyName, // Modify this accordingly
      modifiedDate: new Date().toISOString(),
    }));
    //console.log('Payload:', payload);
    setLoginErrMsg("");
    setLoginLoading(true);
  
    
    try {
      
      const res = await UpdateAttendanceData(payload);
      if (res.data === 200) {
        // Show success alert
        Alert.alert(
          "Success",
          "Attendance updated successfully!",
          [
            {
              text: "OK",
              onPress: () => {
                // Navigate to get attendance page on OK click
                navigation.navigate('GetAttendance'); // Replace with your target page name
              }
            }
          ]
        );
      }
    } catch (error) {
      console.error("Error updating attendance:", error);
    }finally {
      setLoginLoading(false);
      //setLoginErrMsg("");
    }
  };
  const renderItem = ({ item, index }) => (
    <View>
    <View style={styles.row}>
      <Text style={styles.rowSerialNo}>{index + 1}</Text>
      <Text style={styles.rowRollNoName}>{`${item.rollNo} - ${item.studentName}`}</Text>
      <View style={styles.checkboxContainer}>
      <Checkbox
       // style={styles.checkboxlabel} 
        value={selectedItems[index]}
        onValueChange={() => toggleCheckbox(index)}
      />
       </View>
    </View>
    </View>
  );

  return (
    <View style={styles.wrapper}>
      <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.backgroundcard}>
      
      <View style={styles.content}>
      {/*<View style={styles.contentcard}>*/}
      
      <View style={styles.headerRow}>
        <Text style={styles.columnSerialNo}>S.No</Text>
        <Text style={styles.columnRollNoName}>Student</Text>
        <View style={styles.headerCheckbox}>
        <Checkbox value={headerChecked} onValueChange={toggleHeaderCheckbox} />
          <Text style={styles.cellLabel}>{`${subjectCode} - ${selectedHoursStr} hr`}</Text>
        </View>
      </View>
      <FlatList
        data={attendanceData}
        renderItem={renderItem}
        keyExtractor={(item) => item.rollNo.toString()} // Ensure unique keys
      />
      {/*</View>*/}
      <View style={styles.buttonGroup}>
            <TouchableOpacity
              style={styles.button}
              onPress={handleSubmit}
            >
              <Text style={styles.buttonText}>Update Attendance</Text>
              {loginLoading && (
                    <View style={{ marginLeft: 10 }}>
                      <ActivityIndicator color="white" />
                    </View>
                  )}
            </TouchableOpacity>
          </View>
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
  
  backgroundcard: {
    flex: 1,
    marginTop: 10,
    backgroundColor: "white",
    //borderRadius: 20,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    height: "100%",
  },
  container: {
    flexGrow: 1,
  },
 /* header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },*/
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 10,
    marginTop:10
   
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  columnSerialNo: {
    flex: 1,
    //textAlign: 'center',
    //fontSize:16,
    fontWeight:"bold",
    //padding:5
  },
  columnRollNoName: {
    flex: 5,
     fontWeight:"bold",
    // padding:5,
     textAlign: 'center',
  },
  rowSerialNo: {
    flex: 1,
    //textAlign: 'center',
    padding:5
  },
  rowRollNoName: {
    flex: 2.5,
    flexWrap: 'wrap', 
    padding:5
    //textAlign: 'center',
  },
  checkboxContainer: {
    flex: 1.5, // Adjust based on your layout needs
    justifyContent: 'center', // Center the checkbox horizontally
    alignItems: 'center', // Center the checkbox vertically
  },
 
  
  checkbox: {
    flex: 1,
  
  },
  headerCheckbox: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 3,
    justifyContent: 'flex-end',
    
  },
  cellLabel: {
    //flex: 1,
    //padding: 5,
    marginLeft: 5,
 
    fontWeight: "bold",
    color: "#000",
  },
 
  content: {
    marginTop:40,
    flex: 1,
 
    padding: 0,
    margin: 1,
    
  },
  /*contentcard: {
    width: "100%",
    padding: 5,
    backgroundColor: "white",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    marginBottom: 20,
    marginTop:20,
   
  },*/
 
  
  buttonGroup: {
   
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
  buttonText: {
    color: "white",
    fontSize: 16,
  },
  
});

export default AddAttendance;
