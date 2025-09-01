import { authAxios,publicAxios } from "../config";
import { defaultAxios } from "../config";
import { ApiKey } from "../endpoint";
export const feedbackReq = async () => {
    try {
   
      const res = await authAxios.get(
        `${ApiKey.getFeedbackList}`
      );
  
      const _data = res?.data;
  
      return { error: false, data: _data, message: "", errorMsg: "" };
    } catch (err) {
      let error;
      if (err.response) error = err.response.data.message || "Response error";
      else if (err.request) error = "Request error";
      else error = "Something went wrong please try again later";
      throw { error: true, data: "", message: "", errorMsg: error };
    }
  };
  export const saveFeedbackReq = async (data) => {
    try {
     
  
      const res = await authAxios.post(
        `${ApiKey.saveFeedbackList}`,data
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

  export const deleteFeedbackReq = async (id) => {
    try {       
 
      // Send DELETE request
    //const res = await publicAxios.get(`${ApiKey.deleteFeedbackList}${id}`);
     const res = await authAxios.get(`${ApiKey.deleteFeedbackdata}/${id}`);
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