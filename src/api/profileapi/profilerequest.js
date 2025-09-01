import { authAxios, publicAxios } from "../config";
import { ApiKey } from "../endpoint";
import AsyncStorage from "@react-native-async-storage/async-storage";
export const fetchProfileByParentReq = async () => {
  try {
    
    const res = await authAxios.get(
      `${ApiKey.getStudentProfileList}`
    );

    const _data = res?.data;
    await AsyncStorage.setItem("departmentName", _data.departmentName);
    await AsyncStorage.setItem("departmentId", _data.departmentId.toString());

    return { error: false, data: _data, message: "", errorMsg: "" };
  } catch (err) {
    let error;
    if (err.response) error = err.response.data.message || "Response error";
    else if (err.request) error = "Request error";
    else error = "Something went wrong please try again later";
    throw { error: true, data: "", message: "", errorMsg: error };
  }
};


export const fetchProfileByFacultyReq = async () => {
  try {
   
    const res = await authAxios.get(
      `${ApiKey.getFacultyProfileList}`
    );

    const _data = res?.data;
    await AsyncStorage.setItem("departmentName", _data.department);
    await AsyncStorage.setItem("departmentId", _data.departmentId.toString());
    return { error: false, data: _data, message: "", errorMsg: "" };
  } catch (err) {
    let error;
    if (err.response) error = err.response.data.message || "Response error";
    else if (err.request) error = "Request error";
    else error = "Something went wrong please try again later";
    throw { error: true, data: "", message: "", errorMsg: error };
  }
};

export const viewAttachmentsReq = async (userId,faculty) => {
  try {
   
    const res = await authAxios.get(
      `${ApiKey.viewAttachments}/${userId}/${faculty}`
    );

    const _data = res?.data;
    
    return { error: false, data: _data, message: "", errorMsg: "" };
  } catch (err) {
    let error;
    if (err.response) {
      error = err.response.data.message || "Response error";

      // Handle specific error cases
      if (error === 'An error occurred: Resource not found: "File path is invalid or does not exist."') {
        return { error: true, data: "", message: "NotFound", errorMsg: error };
      }
      if (error === 'An error occurred: Resource not found:"No files available for the given ID."') {
        return { error: true, data: "", message: "NotFound", errorMsg: error };
      }
    } else if (err.request) {
      error = "Request error";
    } else {
      error = "Something went wrong please try again later";
    }

    throw { error: true, data: "", message: "", errorMsg: error };
  }
};

export const updateProfileFacultyData = async (facultyData) => {
  try {
  
    
    const res = await authAxios.post(`${ApiKey.updateFacultyProfileList}`, facultyData);

    const _data = res?.status;

    return { error: false, data: _data, message: "", errorMsg: "" };
  } catch (err) {
    let error;
    if (err.response) error = err.response.data.message || "Response error";
    else if (err.request) error = "Request error";
    else error = "Something went wrong please try again later";
    throw { error: true, data: "", message: "", errorMsg: error };
  }
};


