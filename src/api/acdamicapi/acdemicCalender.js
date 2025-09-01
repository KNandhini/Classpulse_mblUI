
import { authAxios, publicAxios } from "../config";
import { ApiKey } from "../endpoint";
export const InsertAcademicCalender = async (data) => {
  try {
  
    const res = await publicAxios.post(
      `${ApiKey.InsertAcademicCalender}`,data
    );

    const _data = res?.data;
    /*const _data = {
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
export const getAcademiccalenderReq = async (role,year,sem) => {
    try {
  
      const res = await publicAxios.get(
        `${ApiKey.GetAllAcademicCalender}?role=${role}&year=${year}&sem=${sem}`
      );
  
      const _data = res?.data;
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