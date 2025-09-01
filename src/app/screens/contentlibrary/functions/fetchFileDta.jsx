//import { encode } from "base64-arraybuffer";
import { authAxios } from "../../../../api/config";
import { ApiKey } from "../../../../api/endpoint";
import * as FileSystem from "expo-file-system";
const arrayBufferToBase64 = (buffer) => {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return global.btoa(binary);
};
export const fetchFileData = async (fileName, attachmentId) => {
  console.log(attachmentId, fileName, "----------data to get file-----------");
  try {
    const response = await authAxios.get(
      `/${ApiKey.downloadAttachment}/${attachmentId}/ContentLib/${fileName}`,
      {
        responseType: "arraybuffer",
      }
    );
    // console.log("Response Headers:", response);
    // console.log("Response Data Type:", typeof response.data);
    const filePath = `${FileSystem.documentDirectory}${fileName}`;

   // const base64Data = encode(response.data);
   const base64Data = arrayBufferToBase64(response.data);

    await FileSystem.writeAsStringAsync(filePath, base64Data, {
      encoding: FileSystem.EncodingType.Base64,
    });

    // console.log(filePath, "filePath");

    return filePath;
  } catch (error) {
    console.log(error);
  }
};
