import { authAxios } from "../config";
import { ApiKey } from "../endpoint";

export const ContentLibReq = async () => {
  try {
   
    const res = await authAxios.get(
      `${ApiKey.getContentLibList}`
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
export const updateContentLibReq = async (data) => {
  try {
 
    const res = await authAxios.post(
      `${ApiKey.updateContentLibList}`,data
    );

    const _data = res?.status;
   /* const _data = {
      status: res?.status,
      data: res?.data
  };*/
    return { error: false, data: _data, message: "", errorMsg: "" };
  } catch (err) {
    let error;
    if (err.response) error = err.response.data.message || "Response error";
    else if (err.request) error = "Request error";
    else error = "Something went wrong please try again later";
    throw { error: true, data: "", message: "", errorMsg: error };
  }
};
export const saveContentLibReq = async (data) => {
  try {

    const res = await authAxios.post(
      `${ApiKey.saveContentLibList}`,data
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

export const deleteContentLibReq = async (id) => {
  try {      
   
    //const res = await publicAxios.get(`${ApiKey.deleteAssignmentList}${id}`);
   const res = await authAxios.get(`${ApiKey.deleteContentLibList}/${id}`);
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
