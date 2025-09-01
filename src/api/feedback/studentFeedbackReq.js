import { authAxios, publicAxios } from "../config";
import { defaultAxios } from "../config";
import { ApiKey } from "../endpoint";

// getFacultysFoeFeedbackList: "/getSubFacultyList?studentId",
// getFeedbackDetails: "/getFeedbackDetails",//getFeedbackDetails?studentId=256&subjectId=310&facultyId=107
// saveFeedbackDetails: "/InsertFeedBackDetails",
// updateStudentFeedback: "/UpdateSubmitStatus?studentId=256",

export const getStuFeedbackStatusReq = async (studentId) => {
  try {
  
    const res = await publicAxios.get(
      `${ApiKey.getStuFeedbackStatus}=${studentId}`
    );
    const _data = {
      count: res?.data?.length || 0,
    };
    console.log(
      JSON.stringify(_data, null, 2),
      "getStuFeedbackStatus response"
    );
    return { error: false, data: _data, message: "", errorMsg: "" };
  } catch (err) {
    let error;
    if (err.response) error = err.response.data.message || "Response error";
    else if (err.request) error = "Request error";
    else error = "Something went wrong please try again later";
    throw { error: true, data: "", message: "", errorMsg: error };
  }
};

export const fetchFacultysForFeedbackReq = async (studentId) => {
  try {
    const res = await publicAxios.get(
      `${ApiKey.getFacultysForFeedbackList}=${studentId}`
    );
    const _data = res?.data || [];
    // console.log(
    //   JSON.stringify(_data, null, 2),
    //   "fetchFacultysForFeedbackReq response"
    // );
    return { error: false, data: _data, message: "", errorMsg: "" };
  } catch (err) {
    let error;
    if (err.response) error = err.response.data.message || "Response error";
    else if (err.request) error = "Request error";
    else error = "Something went wrong please try again later";
    throw { error: true, data: "", message: "", errorMsg: error };
  }
};

export const fetchFeedbackDetailsReq = async (studentId, facData) => {
  const url = `${ApiKey.getFeedbackDetails}=${studentId}&subjectId=${facData?.subjectId}&facultyId=${facData?.facultyId}`;
  try {
    const res = await publicAxios.get(url);
    const _data = res?.data || {};
    // console.log(
    //   JSON.stringify(_data, null, 2),
    //   "fetchFeedbackDetailsReq response"
    // );
    return { error: false, data: _data, message: "", errorMsg: "" };
  } catch (err) {
    let error;
    if (err.response) error = err.response.data.message || "Response error";
    else if (err.request) error = "Request error";
    else error = "Something went wrong please try again later";
    throw { error: true, data: "", message: "", errorMsg: error };
  }
};

export const saveCurrentFeedbackReq = async (body) => {
  try {
  
    // console.log(JSON.stringify(body, null, 2), "saveCurrentFeedbackReq body");
    const res = await publicAxios.post(`${ApiKey.saveFeedbackDetails}`, body);
    const _data = res?.data || {};
    // console.log(
    //   JSON.stringify(_data, null, 2),
    //   "saveCurrentFeedbackReq response"
    // );
    return { error: false, data: "", message: "", errorMsg: "" };
  } catch (err) {
    let error;
    console.log(err, "saveCurrentFeedbackReq error");

    if (err.response) error = err.response.data.message || "Response error";
    else if (err.request) error = "Request error";
    else error = "Something went wrong please try again later";
    throw { error: true, data: "", message: "", errorMsg: error };
  }
};

export const updateStudentFeedbackReq = async (studentId) => {
  try {
   
    const res = await publicAxios.post(
      `${ApiKey.updateStudentFeedback}=${studentId}`
    );
    const _data = res?.data;
    // console.log(
    //   JSON.stringify(_data, null, 2),
    //   "updateStudentFeedbackReq response"
    // );
    return { error: false, data: _data, message: "", errorMsg: "" };
  } catch (err) {
    let error;
    if (err.response) error = err.response.data.message || "Response error";
    else if (err.request) error = "Request error";
    else error = "Something went wrong please try again later";
    throw { error: true, data: "", message: "", errorMsg: error };
  }
};
