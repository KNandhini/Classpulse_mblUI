

import { authAxios,publicAxios,defaultAxios } from "../config";
import { ApiKey } from "../endpoint"; 
 
export const getAssignmentReq = async () => {
  try {
    
   //const studentId = await AsyncStorage.getItem('studentId');
    const res = await authAxios.get(
      `${ApiKey.getAssignmentList}`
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
export const updateAssignmentReq = async (data) => {
  try {

    const res = await authAxios.post(
      `${ApiKey.updateAssignmentList}`,data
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
export const saveAssignmentReq = async (data) => {
  try {
    

    const res = await authAxios.post(
      `${ApiKey.saveAssignmentList}`,data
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

export const deleteAssignmentReq = async (id) => {
  try {      
   
    //const res = await publicAxios.get(`${ApiKey.deleteAssignmentList}${id}`);
   const res = await authAxios.get(`${ApiKey.deleteAssignment}/${id}`);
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
{/*export const UploadFacultyStudentFile = async ( {id, TypeofUser, formFiles }) => {
  try {

    const formData = new FormData();

    // Append metadata
    formData.append("id", id);
    formData.append("TypeofUser", TypeofUser);

    // Append files to FormData as binary
   /* if (formFiles?.assets && formFiles.assets.length > 0) {
      // Use a for loop to iterate over the files, similar to your previous code
      for (let index = 0; index < formFiles.assets.length; index++) {
        const file = formFiles.assets[index];
    
        if (file.uri && file.fileName && file.mimeType) {
          // Append each file to the FormData, similar to your previous method
          formData.append("FormFiles", {
            uri: file.uri,
            type: file.mimeType, // Use the correct mimeType
            name: file.fileName, // Use the fileName directly
          });
        } else {
          console.error("File object is missing required properties:", file);
        }
      }
    } else {
      console.error("No valid files to upload.");
      throw { error: true, message: "No files to upload." };
    }
*/
/*if ((formFiles?.assets && formFiles.assets.length > 0) 
 // || (formFiles && formFiles.length > 0)
)
 {
  // Choose the file array to loop through: either formFiles.assets or formFile
 // const files = formFiles?.assets && formFiles.assets.length > 0 ? formFiles.assets : formFiles;

  // Loop through the files array
  //for (let index = 0; index < files.length; index++) {
//    const file = files[index];
for (let index = 0; index < formFiles.assets.length; index++) {
 
  const file = formFiles.assets[index];

    //if (file.uri && file.fileName && file.mimeType) {
      // Check if the file is an image (PNG)
      if (file.mimeType === 'image/png') {
  
        formData.append("FormFiles", {
          uri: file.uri,
          type: file.mimeType, // 'image/png'
          name: file.fileName,
        });
      } 
      // Check if the file is a document (PDF, Word, Excel, etc.)
      else if ([
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "application/vnd.ms-excel",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      ].includes(file.mimeType)) {
        // Append document file to FormData
        formData.append("FormFiles", {
          uri: file.uri,
          type: file.mimeType, // Correct mimeType for document types
          name: file.name, // Correctly use the file name
        });
      } else {
        console.error("Unsupported file type or missing properties:", file);
      }
    /*} else {
      console.error("File object is missing required properties:", file);
    }*/
  }
/*} else {
  console.error("No valid files to upload.");
  throw { error: true, message: "No files to upload." };
}

// Make the API request to upload the file
/*try {
 
  const response = await publicAxios.post(`${ApiKey.uploadFacultyStudentFile}`, formData);

  console.log("Upload response:", response); // Debug: Check the response
  return response;
} catch (error) {
  console.error("Error uploading file:", error);
  throw error;
}*/

    

    // Make the API request to upload the file
  /*  const response = await publicAxios.post(`${ApiKey.uploadFacultyStudentFile}`, formData
     );

    console.log("Upload response:", response); // Debug: Check the response
    return response;
 /* }  catch (error) {
      console.error("File upload error:", error);
      throw { error: true, message: error.message || "File upload failed." };
  }
};*/

export const UploadFacultyStudentFile = async ({ id, TypeofUser, formFiles }) => {
  try {

    const formData = new FormData();

    // Append metadata
    formData.append("id", id);
    formData.append("TypeofUser", TypeofUser);

    // Check if formFiles contains assets and loop through them using forEach
    if (formFiles?.assets && formFiles.assets.length > 0) {
     
      formFiles.assets.forEach((file) => {
        const fileName = file.fileName || file.name; // Use fileName if available, otherwise fallback to name
        const validImageFormats = ["image/jpeg", "image/png", "image/jpg", "image/bmp"];
        if (file.uri && fileName && file.mimeType) {
        
          if (validImageFormats.includes(file.mimeType)) {
            formData.append("FormFiles", {
              uri: file.uri,
              type: file.mimeType,
              name: fileName, 
            });
          }
         
          else if ([
            "application/pdf",
            "application/msword", // .doc
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
            "application/vnd.ms-excel", // .xls
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // .xlsx
            "text/csv", // .csv
            "application/csv" // alternative for .csv
          ].includes(file.mimeType)) {
          
           
            formData.append("FormFiles", {
              uri: file.uri,
              type: file.mimeType, // Correct mimeType for document types
              name: fileName, // Correctly use the fileName
            });
          } else {
            console.error("Unsupported file type or missing properties:", file);
          }
        } else {
          console.error("File object is missing required properties:", file);
        }
      });
    } else {
      console.error("No valid files to upload.");
      throw { error: true, message: "No files to upload." };
    }
  //console.log(formData,"formData");
    // Make the API request to upload the file
    const response = await publicAxios.post(`${ApiKey.uploadFacultyStudentFile}`, formData
      );

    
   // console.log("Upload response:", response); // Debug: Check the response
    return response;
  } catch (error) {
    console.error("File upload error:", error);
    throw { error: true, message: error.message || "File upload failed." };
  }
};
/*export const UploadInfoGaloreFile1 = async ({ Id, formFiles, ValidDate }) => {
  try {
    const formData = new FormData();

    // Append metadata
    formData.append("Id", Id || 0);
    formData.append("ValidDate", ValidDate || new Date().toLocaleDateString());
    formData.append("CreatedBy", "string"); // Placeholder, update with actual value if needed
    formData.append("CreatedDate", new Date().toISOString());

    // Validate and append files
    if (formFiles?.assets && formFiles.assets.length > 0) {
      formFiles.assets.forEach((file) => {
        const fileName = file.fileName || file.name;
        const validFormats = [
          "image/jpeg", "image/png", "image/jpg", "image/bmp", // Image formats
          "application/pdf", "application/msword", // Documents
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "application/vnd.ms-excel", 
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "text/csv", "application/csv" // CSV
        ];

        if (file.uri && fileName && file.mimeType && validFormats.includes(file.mimeType)) {
          formData.append("InfoFileName", fileName.replace(/\.[^/.]+$/, ""));
          formData.append("InfoFile", {
            uri: file.uri,
            type: file.mimeType,
            name: fileName,
          });
        } else {
          console.error("Unsupported file type or missing properties:", file);
        }
      });
    } else {
      console.error("No valid files to upload.");
      throw new Error("No files to upload.");
    }

    // API call
    const response = await publicAxios.post(
      `${ApiKey.insertInfoGalore}`, // Endpoint URL
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data", // Correct Content-Type for file upload
          Accept: "application/json",           // Expect JSON response
        },
      }
    );

    console.log("Upload response:", response.data); // Debug: Response
    return response.status;
  } catch (error) {
    console.error("File upload error:", error.response?.data || error.message);
    throw new Error(error.message || "File upload failed.");
  }
};*/


export const UploadContentLibFile = async ({
  id,
  TypeofUser,
  formFiles,
}) => {
  try {
   debugger;
    const formData = new FormData();
    formData.append("id", id);
    formData.append("TypeofUser", TypeofUser);

    if (formFiles?.assets && formFiles.assets.length > 0) {
      formFiles.assets.forEach((file) => {
        const fileName = file.fileName || file.name;
        formData.append("FormFiles", {
          uri: file.uri,
          type: file.mimeType,
          name: fileName,
        });
      });
    } else {
      console.error("No valid files to upload.");
      throw { error: true, message: "No files to upload." };
    }
const fullUrl = `${ApiKey.uploadFacultyStudentFile}`;
console.log("Uploading to URL:", fullUrl);
    const response = await publicAxios.post(
      `${ApiKey.uploadFacultyStudentFile}`,
      formData
    );
    debugger;
    return response;
  } catch (error) {
    console.error("File upload error:", error);
    throw { error: true, message: error.message || "File upload failed." };
  }
};

export const UploadInfoGaloreFile = async ({ Id, formFiles, ValidDate }) => {
  try {
    debugger;
    const formData = new FormData();

    // Append metadata
    formData.append("Id", Id || 0);
    formData.append("ValidDate", ValidDate || new Date().toLocaleDateString());
    formData.append("CreatedBy", "string"); // Placeholder, update with actual value if needed
    formData.append("CreatedDate", new Date().toISOString());

    // Validate and append files
    if (formFiles?.assets && formFiles.assets.length > 0) {
      formFiles.assets.forEach((file) => {
        const fileName = file.fileName || file.name;
        const validFormats = [
          "image/jpeg", "image/png", "image/jpg", "image/bmp", // Image formats
          "application/pdf", "application/msword", // Documents
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "application/vnd.ms-excel", 
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "text/csv", "application/csv" // CSV
        ];

        if (file.uri && fileName && file.mimeType && validFormats.includes(file.mimeType)) {
          formData.append("InfoFileName", fileName.replace(/\.[^/.]+$/, ""));
          formData.append("InfoFile", {
            uri: file.uri,
            type: file.mimeType,
            name: fileName,
          });
        } else {
          console.error("Unsupported file type or missing properties:", file);
        }
      });
    } else {
      console.error("No valid files to upload.");
      throw new Error("No files to upload.");
    }

    // API call
    const response = await publicAxios.post(
      `${ApiKey.insertInfoGalore}`, // Endpoint URL
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data", // Correct Content-Type for file upload
          Accept: "application/json",           // Expect JSON response
        },
      }
    );
debugger;
    console.log("Upload response:", response.data); // Debug: Response
    return response.status;
  } catch (error) {
    console.error("File upload error:", error.response?.data || error.message);
    throw new Error(error.message || "File upload failed.");
  }
};

/*export const UploadInfoGaloreFile1 = async ({ Id, formFiles, ValidDate }) => {
  try {
    
    const formData = new FormData();

    // Append metadata
    formData.append("Id", Id || 0);
    formData.append("ValidDate", ValidDate || new Date().toLocaleDateString());
    formData.append("CreatedBy", "string"); // Placeholder, update with actual value if needed
    formData.append("CreatedDate", new Date().toISOString());

    if (formFiles?.assets && formFiles.assets.length > 0) {
      formFiles.assets.forEach((file) => {
        const fileName = file.fileName || file.name;
        formData.append("InfoFileName", fileName.replace(/\.[^/.]+$/, ""));
        formData.append("FormFiles", {
          uri: file.uri,
          type: file.mimeType,
          name: fileName,
        });
      });
    } else {
      console.error("No valid files to upload.");
      throw { error: true, message: "No files to upload." };
    }


   

    // API call
    const response = await publicAxios.post(
      `${ApiKey.insertInfoGalore}`, // Endpoint URL
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data", // Correct Content-Type for file upload
          Accept: "application/json",           // Expect JSON response
        },
      }
    );

    console.log("Upload response:", response.data); // Debug: Response
    return response.status;
  } catch (error) {
    console.error("File upload error:", error.response?.data || error.message);
    throw new Error(error.message || "File upload failed.");
  }
};*/

export const UploadFile = async ({
  Id,ActivityID,ActivityName, formFiles 
}) => {
  try {
   
    const formData = new FormData();
    formData.append("Id", Id);
 
    formData.append("ActivityID", ActivityID);
    formData.append("ActivityName", ActivityName);

    if (formFiles?.assets && formFiles.assets.length > 0) {
      formFiles.assets.forEach((file) => {
        const fileName = file.fileName || file.name;
        formData.append("FormFiles", {
          uri: file.uri,
          type: file.mimeType,
          name: fileName,
        });
      });
    } else {
      console.error("No valid files to upload.");
      throw { error: true, message: "No files to upload." };
    }

    const response = await publicAxios.post(
      `${ApiKey.uploadfile}`,
      formData
    );
    return response;
  } catch (error) {
    console.error("File upload error:", error);
    throw { error: true, message: error.message || "File upload failed." };
  }
};





export const uploadActivity1 = async ({ Id,ActivityID,ActivityName, formFiles }) => {
  try {

    const formData = new FormData();

    // Append metadata
    formData.append("Id", Id);
 
    formData.append("ActivityID", ActivityID);
    formData.append("ActivityName", ActivityName);

    // Check if formFiles contains assets and loop through them using forEach
    if (formFiles?.assets && formFiles.assets.length > 0) {
     
      formFiles.assets.forEach((file) => {
        const fileName = file.fileName || file.name; // Use fileName if available, otherwise fallback to name
        const validImageFormats = ["image/jpeg", "image/png", "image/jpg", "image/bmp"];
        if (file.uri && fileName && file.mimeType) {
          formData.append("FileName", fileName.split('.').slice(0, -1).join('.'));
          if (validImageFormats.includes(file.mimeType)) {
            formData.append("FormFiles", {
              uri: file.uri,
              type: file.mimeType,
              name: fileName, 
            });
          }
         
          else if ([
            "application/pdf",
            "application/msword", // .doc
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
            "application/vnd.ms-excel", // .xls
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // .xlsx
            "text/csv", // .csv
            "application/csv" // alternative for .csv
          ].includes(file.mimeType)) {
          
            formData.append("FileName", fileName.split('.').slice(0, -1).join('.'));
            formData.append("FormFiles", {
              uri: file.uri,
              type: file.mimeType, // Correct mimeType for document types
              name: fileName, // Correctly use the fileName
            });
          } else {
            console.error("Unsupported file type or missing properties:", file);
          }
        } else {
          console.error("File object is missing required properties:", file);
        }
      });
    } else {
      console.error("No valid files to upload.");
      throw { error: true, message: "No files to upload." };
    }
  //console.log(formData,"formData");
    // Make the API request to upload the file
    const response = await publicAxios.post(`${ApiKey.uploadfile}`, formData
      );

  
   // console.log("Upload response:", response); // Debug: Check the response
    return response;
  } catch (error) {
    console.error("File upload error:", error);
    throw { error: true, message: error.message || "File upload failed." };
  }
};

export const downloadAttachment = async ({ id, type, fileName }) => {
  try {
  
    //await authAxios.get(`${ApiKey.getAttendanceList}/${id}/${month}/${year}`);
    const response = await authAxios.get(`${ApiKey.downloadAttachment}/${id}/${type}/${fileName}`);
    return response;
  } catch (error) {
    console.error("File download error:", error);
    throw { error: true, message: error.message || "File download failed." };
  }
};