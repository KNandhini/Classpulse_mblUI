import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';

//const _baseURL = "http://prasath-001-site6.ftempurl.com/api"//"https://10.0.2.2:7030/api" //"http://prasath-001-site6.ftempurl.com/api";//"https://localhost:7030/api";//"https://10.0.2.2:7030/api" ;   //"http://192.168.1.2:7030/api"; 
//https://localhost:7030/api //http://103.53.52.215:83/api
/*const _baseURL ="http://103.53.52.215:83/api";
const _appURL ="https://tptams.in/api/";
const _defaultURL ="http://103.53.52.215:83/";*/

const _baseURL ="http://103.62.146.210:81/api";
const _appURL ="http://103.62.146.210:83/api/";
const _defaultURL ="http://103.62.146.210:81/";

export const authAxios = axios.create({
  // timeout: 60000,
  baseURL: _baseURL,
  
});
export const publicAxios = axios.create({
  // timeout: 60000,
  //baseURL: _baseURL,
  baseURL:_appURL
});
export const defaultAxios = axios.create({
  // timeout: 60000,
  baseURL: _defaultURL,
  
});

authAxios.interceptors.request.use(async (config) => {
  const access_token = await AsyncStorage.getItem("token");
  if (access_token != null && config.headers.Authorization === undefined) {
    config.headers.Authorization = `bearer ${access_token}`;
  }
  return config;
});

publicAxios.interceptors.request.use(async (config) => {
  config.headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  return config;
});
