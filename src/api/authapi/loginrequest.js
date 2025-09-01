import { authAxios } from "../config";
import { ApiKey } from "../endpoint";
import AsyncStorage from "@react-native-async-storage/async-storage";
export const userLoginReq = async ({  mobileNo, username, password, role }) => {
  try {

    const body = {
      mobileNo: mobileNo || "", 
      username: username || "", 
      password: password || "", 
      role: role || "" 
    };
    const res = await authAxios.post(`${ApiKey.loginKey}`, body);
    const expiresAt = new Date(new Date().getTime() + 24 * 60 * 60 * 1000); // 24 hours from now
    //const expiresAt = new Date(new Date().getTime() + 3 * 60 * 1000); 
    
    const _data = {
      
      accessToken: res?.data?.accessToken || "",
      expiresAt: expiresAt.toString(),
      username: res?.data?.username || "",
      userRole: res?.data?.userRole || "",
      userId: res?.data?.userId || "",
     
    };
    await AsyncStorage.setItem("token", _data.accessToken);
    await AsyncStorage.setItem("tokenExpire", _data.expiresAt);
    await AsyncStorage.setItem("roleName", _data.userRole);
    await AsyncStorage.setItem("id", _data.userId.toString());
    await AsyncStorage.setItem("username", _data.username);
    await AsyncStorage.setItem("departmentName", "");
    await AsyncStorage.setItem("departmentId","");
    return { error: false, data: _data, message: "", errorMsg: "" };
  } catch (err) {
   
    let error;
    if (err.response) error = err.response.data.message || "Response error";
    else if (err.request) error = "Request error";
    else error = "Something went wrong please try again later";
    throw { error: true, data: "", message: "", errorMsg: error };
  }
};
