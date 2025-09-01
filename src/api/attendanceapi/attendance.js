import { authAxios, publicAxios } from "../config";
import { ApiKey } from "../endpoint";
import AsyncStorage from "@react-native-async-storage/async-storage";
export const attendanceReq = async ({ month,year }) => {
  try {

    const id = await AsyncStorage.getItem('id');
    /*const body = {
      id:studentId,
      month: month,
      year: year
    };*/
    const res = await authAxios.get(`${ApiKey.getAttendanceList}/${id}/${month}/${year}`);
    const _data = res?.data;
    return { error: false, data: _data, message: "", errorMsg: "" };
  } catch (err) {
   
    let error;
    if (err.response) error = err.response.data.message || "Response error";
    if (error === "Sequence contains no elements") {
      error = `No attendance found`;
      //for ${month}-${year}
    }
    else if (err.request) error = "Request error";
    else error = "Something went wrong please try again later";
    throw { error: true, data: "", message: "", errorMsg: error };
  }
};

export const fetchAttendanceData = async ({ departmentId,      
  sem,
  year,
  sec,
  selectedBatchNames,
        selectedHoursStr,
  attendanceDate,
  subjectCode, }) => {
  try {

    
    const body = {
      department: departmentId|| 0,
      year: year.toString()|| "",
      Sem: sem || "",
      Section: sec || "",
      batch: selectedBatchNames || "",
      HoursDay:selectedHoursStr || "",
      AttendanceDate:attendanceDate || "",
      SubjectCode:subjectCode||""
    };
    const res = await publicAxios.get(`${ApiKey.getAllAttendance}`, {
      params: body,
    });
    const _data = res?.data;
    return { error: false, data: _data, message: "", errorMsg: "" };
  } catch (err) {
   
    let error;
    if (err.response) error = err.response.data.message || "Response error";
    if (error === "Sequence contains no elements") {
      error = `No attendance found`;
      //for ${month}-${year}
    }
    else if (err.request) error = "Request error";
    else error = "Something went wrong please try again later";
    throw { error: true, data: "", message: "", errorMsg: error };
  }
};
export const updateAssignmentReq = async (data) => {
  try {
 
    const res = await authAxios.post(
      `${ApiKey.updateAssignmentList}`,data
    );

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
export const UpdateAttendanceData = async (data) => {
  try {
    
    
    const res = await publicAxios.post(
      `${ApiKey.updateAttendanceList}`,data
    );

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
