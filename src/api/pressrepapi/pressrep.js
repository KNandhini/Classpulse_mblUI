import { authAxios, publicAxios } from "../config";
import { ApiKey } from "../endpoint";

export const PressRepReq = async (id,departmentId) => {
  try {
  
    const res = await publicAxios.get(
      `${ApiKey.GetActivityData}?Type=${id}&DepartmentId=${departmentId}`
    );

    const _data = res?.data;
   // console.log(res?.data,"data");
    return { error: false, data: _data, message: "", errorMsg: "" };
  } catch (err) {
    let error;
    if (err.response) error = err.response.data.message || "Response error";
    else if (err.request) error = "Request error";
    else error = "Something went wrong please try again later";
    throw { error: true, data: "", message: "", errorMsg: error };
  }
};
export const updatePressRepReq = async (data) => {
  try {
 
    const res = await publicAxios.post(
      `${ApiKey.UpdateActivityData}`,data
    );

    const _data = {
      status: res?.status,
      data: res?.data
  };
    return { error: false, data: _data, message: "", errorMsg: "" };
  } catch (err) {
    let error;
    if (err.response) error = err.response.data.message || "Response error";
    else if (err.request) error = "Request error";
    else error = "Something went wrong please try again later";
    throw { error: true, data: "", message: "", errorMsg: error };
  }
};
export const savePressRepReq = async (data) => {
  try {

    const res = await publicAxios.post(
      `${ApiKey.InsertActivityData}`,data
    );

   // const _data = res?.status;
   const _data = {
    status: res?.status,
    data: res?.data
};

    return { error: false, data: _data, message: "", errorMsg: "" };
  } catch (err) {
    let error;
    if (err.response) error = err.response.data.message || "Response error";
    else if (err.request) error = "Request error";
    else error = "Something went wrong please try again later";
    throw { error: true, data: "", message: "", errorMsg: error };
  }
};

export const deletePressRepReq = async (id) => {
  try {      
   
    //const res = await publicAxios.get(`${ApiKey.deleteAssignmentList}${id}`);
    const res = await publicAxios.post(`${ApiKey.DeleteActivityData}?id=${id}`);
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
