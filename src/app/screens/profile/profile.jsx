import { AntDesign } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert, ScrollView, StatusBar, StyleSheet,
  Text, TextInput, TouchableOpacity, View
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { fetchProfileByFacultyReq, updateProfileFacultyData } from "../../../api/profileapi/profilerequest";
import { profile } from "../../redux/slices/profileslice";
const Profile = () => {
  const navigation = useNavigation();
  const user = useSelector((state) => state.profile.profileuser.data);

  // Backup of original data
  const formatDate = (dateString) => {
    if (!dateString) return "";
    return dayjs(dateString).format("DD-MM-YYYY");
  };
  const removeExtraSpaces = (text) => {
    // Check if the text is defined and is a string, otherwise return an empty string
    if (typeof text !== "string") {
      return "";
    }
    // Replace multiple spaces with a single space and trim leading/trailing spaces
    return text.replace(/\s+/g, " ").trim();
  };
  const studentCleanedName = removeExtraSpaces(user.studentName);
  const facultyCleanedName = removeExtraSpaces(user.facultyName);

  const [roleName, setRoleName] = useState(null);
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const dispatch = useDispatch();

  const [facultyData, setFacultyData] = useState({
    id: user?.id || "",
    userName: user?.userName || "",
    password: user?.password || "",
    roleId: user?.roleId || "",
    role: user?.role || "",
    facultyId: user?.facultyId || "",
    facultyName: user?.facultyName || "",
    faculty_FirstName: user?.faculty_FirstName || "",
    faculty_MiddleName: user?.faculty_MiddleName || "",
    faculty_LastName: user?.faculty_LastName || "",
    gender: user?.gender || "",
    departmentId: user?.departmentId || "",
    department: user?.department || "",
    facultyMobileNo_1: user?.facultyMobileNo_1 || "",
    facultyMobileNo_2: user?.facultyMobileNo_2 || "",
    email: user?.email || "",
    photo: user?.photo || "",
    indentRoleName: user?.indentRoleName || "",
    fdpRoleName: user?.fdpRoleName || "",
    createdBy: user?.createdBy || "",
    createdDate: user?.createdDate || "",
    modifiedBy: user?.modifiedBy || "",
    modifiedDate: user?.modifiedDate || "",
    files: user?.files || "",
    fileList: user?.fileList || [],
    fileNames: user?.fileNames || "",
  });

  const [studentData, setStudentData] = useState({
    aadharNo: user?.aatharNumber || "",
    academicYear: `${user?.acadamicYearFrom || ""} - ${
      user?.acadamicYearTo || ""
    }`,
    course: "Diploma",
    departmentName: user?.departmentName || "",
    dateOfBith: formatDate(user?.dob) || "",
    dateofAdmission: formatDate(user?.dateofJoining) || "",
    emailId: user?.emailId || "",
    motherName: user?.motherName || "",
    motherMobileNo: user?.mother_MobileNumber || "",
    fatherName: user?.fatherName || "",
    fatherMobileNo: user?.father_MobileNumber || "",
    address: user?.permanentAddress || "",
  });

  const [isEditing, setIsEditing] = useState(false); // New state for editing mode
  const [originalData, setOriginalData] = useState({
    facultyData,
    studentData,
  });

  useEffect(() => {
    const getRoleName = async () => {
      const storedRoleName = await AsyncStorage.getItem("roleName");
      setRoleName(storedRoleName);
    };

    getRoleName();
  }, []);

  useEffect(() => {
    if (roleName === "Faculty") {
      setFacultyData({
        id: user?.id || 0,
        userName: user?.userName || "",
        password: user?.password || "",
        roleId: user?.roleId || 0,
        role: user?.role || "",
        facultyId: user?.facultyId || "",
        facultyName: user?.facultyName || "",
        faculty_FirstName: user?.faculty_FirstName || "",
        faculty_MiddleName: user?.faculty_MiddleName || "",
        faculty_LastName: user?.faculty_LastName || "",
        gender: user?.gender || "",
        departmentId: user?.departmentId || 0,
        department: user?.department || "",
        facultyMobileNo_1: user?.facultyMobileNo_1 || "",
        facultyMobileNo_2: user?.facultyMobileNo_2 || "",
        email: user?.email || "",
        photo: user?.photo || "",
        indentRoleName: user?.indentRoleName || "",
        fdpRoleName: user?.fdpRoleName || "",
        createdBy: user?.createdBy || "",
        createdDate: user?.createdDate || new Date().toISOString(),
        modifiedBy: user?.modifiedBy || "",
        modifiedDate: user?.modifiedDate || new Date().toISOString(),
        files: facultyData.files || null,
        fileList: Array.isArray(facultyData.fileList)
          ? facultyData.fileList
          : ["string"],
        fileNames: facultyData.fileNames || "string",
      });
    } else if (roleName === "Parent" || roleName === "Student") {
      setStudentData({
        aadharNo: user?.aatharNumber || "",
        academicYear: `${user?.acadamicYearFrom || ""} - ${
          user?.acadamicYearTo || ""
        }`,
        course: "Diploma",
        departmentName: user?.departmentName || "",
        dateOfBith: formatDate(user?.dob) || "",
        dateofAdmission: formatDate(user?.dateofJoining) || "",
        emailId: user?.emailId || "",
        motherName: user?.motherName || "",
        motherMobileNo: user?.mother_MobileNumber || "",
        fatherName: user?.fatherName || "",
        fatherMobileNo: user?.father_MobileNumber || "",
        address: user?.permanentAddress || "",
      });
    }
    setOriginalData({ facultyData, studentData });
  }, [user, roleName]);
  const fields =
    roleName === "Faculty"
      ? [
          { label: "Department", field: "department",multiline: true},
          { label: "Designation", field: "role" },
          { label: "Faculty Id", field: "facultyId" },
          { label: "Email", field: "email",multiline: true },
          {
            label: "Primary Mobile No.",
            field: "facultyMobileNo_1",
            keyboardType: "numeric",
            maxLength: 10,
          },
          {
            label: "Secondary Mobile No.",
            field: "facultyMobileNo_2",
            keyboardType: "numeric",
            maxLength: 10,
          },
          { label: "FDP Rolename", field: "fdpRoleName" },
          { label: "Indent Rolename", field: "indentRoleName" },
        ]
      : [
          {
            label: "Aadhaar No.",
            field: "aadharNo",
            keyboardType: "numeric",
            maxLength: 12,
          },
          {
            label: "Academic Year",
            field: "academicYear",
            keyboardType: "numeric",
            maxLength: 15,
          },
          { label: "Course", field: "course" },
          { label: "Department", field: "departmentName",multiline: true },
          { label: "Date Of Birth", field: "dateOfBith" },
          { label: "Date Of Admission", field: "dateofAdmission" },
          { label: "Email", field: "emailId" ,multiline: true},
          { label: "Mother's Name", field: "motherName" },
          {
            label: "Mother's Mobile No.",
            field: "motherMobileNo",
            keyboardType: "numeric",
            maxLength: 10,
          },
          { label: "Father's Name", field: "fatherName" },
          {
            label: "Father's Mobile No.",
            field: "fatherMobileNo",
            keyboardType: "numeric",
            maxLength: 10,
          },
          {
            label: "Address",
            field: "address",
            multiline: true,
          },
        ];

  // Function to handle text input changes
  const handleInputChange = (field, value) => {
    if (field === "facultyMobileNo_1" || field === "facultyMobileNo_2") {
      // Remove any non-numeric characters
      value = value.replace(/[^0-9]/g, "");
    }

    setFacultyData({
      ...facultyData,
      [field]: value, // Remove non-numeric characters
    });
  };

  const handleEditPress = () => {
    setIsEditing(true); // Enable editing mode
  };

  const handleUpdatePress = async () => {
    setLoginErrMsg("");
    setLoginLoading(true);
    try {
      const res = await updateProfileFacultyData(facultyData);
      if (res.data === 204) {
        const profileData = await fetchProfileByFacultyReq();
        dispatch(profile(profileData));
        setOriginalData({ facultyData: profileData });

        // Disable editing mode
        setIsEditing(false);
        Alert.alert("Success", "Profile updated successfully");
      } // Update the backup data
    } catch (error) {
      setLoginErrMsg(error.errorMsg);
    } finally {
      setLoginLoading(false);
    }
  };

  const handleCancelPress = () => {
    //navigation.navigate("Dashboard");
    setFacultyData(originalData.facultyData);
    setIsEditing(false); // Disable editing mode
  };

  const editableFields = new Set([
    "email",
    "facultyMobileNo_1",
    "facultyMobileNo_2",
  ]);
  const renderInfoRow = ({
    label,
    field,
    multiline,
    numberOfLines,
    roles,
    keyboardType,
    maxLength,
  }) => {
    if (roles && !roles.includes(roleName)) {
      return null;
    }
  
    const isEditable = isEditing && editableFields.has(field);
    const isNonEditable = isEditing && !editableFields.has(field);
    
    // Determine the background color based on the editability
    const backgroundColor = isEditing
      ? isEditable
        ? 'white' // Editable fields background
        : 'lightgray' // Non-editable fields background
      : 'white'; // Default background when not editing
  
    const isAddressField =
      field === "address" && (roleName === "Parent" || roleName === "Student");
  
    return (
      <View key={field} style={styles.infoRow}>
        <Text style={styles.infoLabel}>{label}</Text>
        {isAddressField ? (
          <TextInput
            style={[
              styles.infoValue,
              { height: 100, textAlignVertical: "top", padding: 5, backgroundColor }
            ]}
            value={studentData[field]}
            multiline={true}
            numberOfLines={4}
            keyboardType={keyboardType || "default"}
            editable={false} // Address fields are always non-editable in this case
          />
        ) : (
          <TextInput
            style={[
              styles.infoValue,
              { backgroundColor }
            ]}
            value={roleName === "Faculty" ? facultyData[field] : studentData[field]}
            editable={isEditable} // Make editable only if it's in editableFields
            multiline={multiline} // Set multiline for the department field
            numberOfLines={numberOfLines|| (multiline ? 3 : 1)} 
            onChangeText={(value) => handleInputChange(field, value)}
            keyboardType={keyboardType || "default"}
            maxLength={maxLength}
          />
        )}
      </View>
    );
  };
  
  

  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.backgroundcard}>
          <View style={styles.profileInfo}>
            {roleName === "Parent" || roleName === "Student" ? (
              <>
                <Text style={styles.profileName}>{studentCleanedName}</Text>
                <Text style={styles.profileDetail}>Roll No: {user.rollNo}</Text>
                <Text style={styles.profileDetail}>
                  Department: {user.departmentName}
                </Text>
              </>
            ) : roleName === "Faculty" ? (
              <>
                <View style={styles.headerContainer}>
                  
                    <Text style={styles.profileName}>{facultyCleanedName}</Text>
                    {!isEditing &&(
                    <TouchableOpacity
                      style={styles.editIcon}
                      onPress={handleEditPress}
                    >
                      <AntDesign name="edit" size={24} color="#7292CF" />
                    </TouchableOpacity>
                 
                    )}
                </View>
              </>
            ) : null}
          </View>
          
          <View style={styles.infoContainer}>
            {fields.map((field) => renderInfoRow(field))}
          </View>
          {isEditing && ( // Show buttons only in edit mode
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={styles.button}
                onPress={handleUpdatePress}
              >
                <Text style={styles.buttonText}>Update</Text>
                {loginLoading && <ActivityIndicator color="white" />}
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.button}
                onPress={handleCancelPress}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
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
    backgroundColor: "#7292CF",
  },
 
  container: {
    flexGrow: 1,

    //padding: 20,
  },
  
  headerContainer: {
    flexDirection: 'row',         // Align items horizontally
    justifyContent: 'space-between', // Push the text to the left and icon to the right
    alignItems: 'center', 
      
  },
  
 
  editIcon: {
    padding: 5,  
    justifyContent:"space-between"                 // Add padding to increase touch area
  },
  backgroundcard: {
    flex: 1,
    marginTop: 30,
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
  profileInfo: {
    flexDirection: "column",
   // alignItems: "center",
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#7292CF",
    borderRadius: 10,
    marginBottom: 20,
    padding: 10,
    //justifyContent: "space-between",
  },


 
  profileName: {
    color: "black",
    fontSize: 18,
    fontWeight: "bold",
  },
  profileDetail: {
    color: "#555",
    fontSize: 14,
    marginTop: 2,
  },

  infoContainer: {
    marginTop: 10,
  },

  infoLabel: {
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
    padding: 5,
  },

  /*infoValue: {
    flex: 1,
    fontSize: 16,
    height: 50,
    borderColor: "#ced4da",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
    color: "black",
  },*/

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
  infoValue: {
    flex: 1,
    fontSize: 16,
    height: 50,
    borderColor: "#ced4da",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
    color: "black",
  },

  /*infoValueDisabled: {
    flex: 1,
    fontSize: 16,
    height: 50,
    borderColor: "#ced4da",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
    color: "gray", // Gray out the text color
    backgroundColor: "#f0f0f0", // Light gray background for non-editable fields
  },*/
});

export default Profile;
