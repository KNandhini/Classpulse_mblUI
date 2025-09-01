import * as FileSystem from "expo-file-system";
import { Alert, Platform } from "react-native";
import * as Notifications from "expo-notifications";
import {_baseURL, authAxios } from "../../../../api/config";
import { ApiKey } from "../../../../api/endpoint";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export const handleDownload = async (fileName, attachmentId) => {
  debugger;
  const uri = `http://103.62.146.210:81/api/${ApiKey.downloadAttachment}/${attachmentId}/PressReport/${fileName}`;
  try {
    debugger;
    const response = await authAxios.get(uri, { responseType: "blob" });

    if (response.status !== 200) {
      throw new Error(`Error fetching file: ${response.statusText}`);
    }
debugger;
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Download Started",
        body: `${fileName}`,
      },
      trigger: null,
    });
    const authToken = response.config.headers.Authorization;
    const result = await FileSystem.downloadAsync(
      uri,
      FileSystem.documentDirectory + fileName,
      {
        headers: {
          Authorization: authToken, // Use the extracted token
          Accept: "application/json, text/plain, */ *",
        },
      },
      (downloadProgress) => {
        const progress =
          downloadProgress.totalBytesWritten /
          downloadProgress.totalBytesExpectedToWrite;
      }
    );

    const contentType =
      result.headers["content-type"] || result.headers["Content-Type"];
    const mimeType = contentType;

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Download Complete",
        body: `${fileName} has been downloaded successfully.`,
      },
      trigger: null,
    });
    // Save the downloaded file
    await saveFile(result.uri, fileName, mimeType);
    Alert.alert(
      "Download Complete",
      `${fileName} has been downloaded and saved successfully.`
    );
  } catch (error) {
    console.log("Error downloading file:", error);
  }
};

async function saveFile(uri, filename, mimetype) {
  if (Platform.OS === "android") {
    const permissions =
      await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

    if (permissions.granted) {
      const base64 = await FileSystem.readAsStringAsync(uri, {
        encoding: FileSystem.EncodingType.Base64,
      });

      await FileSystem.StorageAccessFramework.createFileAsync(
        permissions.directoryUri,
        filename,
        mimetype
      )
        .then(async (uri) => {
          await FileSystem.writeAsStringAsync(uri, base64, {
            encoding: FileSystem.EncodingType.Base64,
          });
        })
        .catch((e) => console.log(e, "catch"));
    } else {
      shareAsync(uri);
    }
  } else {
    shareAsync(uri);
  }
}
