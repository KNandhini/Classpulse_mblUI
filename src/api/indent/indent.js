import { authAxios,publicAxios } from "../config";
import { defaultAxios } from "../config";
import { ApiKey } from "../endpoint";
export const indentReq = async () => {
    try {
 
      const res = await publicAxios.get(
        `${ApiKey.getAllIndent}`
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
  export const updateIndentReq = async (data) => {
    try {
  
      const res = await publicAxios.post(
        `${ApiKey.updateIndentList}`,data
      );
  
      //const _data = res?.status;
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
  