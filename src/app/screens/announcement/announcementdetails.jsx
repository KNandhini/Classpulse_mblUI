// DetailsScreen.js
import { useNavigation, useRoute } from "@react-navigation/native";
import dayjs from 'dayjs';

import React, { useState, useEffect } from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
} from "react-native";
//import Icon from "react-native-vector-icons/MaterialIcons";
import { authAxios, publicAxios, defaultAxios } from "../../../api/config";
import { ApiKey } from "../../../api/endpoint";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import * as Notifications from "expo-notifications";
import * as FileSystem from "expo-file-system";
import { MaterialIcons } from "@expo/vector-icons";
const DetailsScreen = () => {
  const route = useRoute();
  const { announcement } = route.params;
  const announcementDate = dayjs(announcement.announcementDate).format(
    "DD-MMM-YYYY"
  );
  const [attachments, setAttachments] = useState([]);
  const [progress, setProgress] = useState(0);
 /* const chiefGuests = [
    event.eventData.nameOfTheChiefGuest,
    event.eventData.nameOfTheChiefGuest2,
    event.eventData.nameOfTheChiefGuest3,
    event.eventData.nameOfTheChiefGuest4,
    event.eventData.nameOfTheChiefGuest5,
  ];*/

  // API call to get attachments
  const ViewAttachments = async (id) => {
    try {
      const type = "Announcement";
      const response = await authAxios.get(
        `${ApiKey.viewAttachments}/${id}/${type}`
      );
      setAttachments(response.data);
      processAttachments(response.data);
    } catch (error) {
      //Alert.alert("Error", "Failed to fetch attachments");
    }
  };

  // Use useEffect to call the ViewAttachments API only if filepath > 0
  useEffect(() => {
    if (announcement.files && announcement?.files?.length > 0) {
      // Call the ViewAttachments API if filepath is available
      ViewAttachments(announcement.id);
    }
  }, [announcement]);

  useEffect(() => {
    const requestPermissions = async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission required",
          "Notification permissions are needed to send notifications."
        );
      }
    };
    requestPermissions();
  }, []);
  const processAttachments = (data) => {
    
    const processedData = [];

    for (const file of data) {
      const { blobData, fileName, filePath } = file;

      if (blobData && blobData?.length > 0) {
        // Convert blob data to a base64 image URL
        const base64 = `data:image/png;base64,${blobData}`; // Adjust the image type if necessary
        processedData.push({ type: "image", src: base64, fileName });
      } else {
        // Handle as a regular file
        processedData.push({ type: "file", fileName, filePath });
      }
    }

    setAttachments(processedData);
  };

  const renderFileContent = () => {
    
    return attachments.map((file, index) => {
      const { fileName } = file;
      let filename = "";
      let extension = "";

      if (typeof fileName === "string" && fileName.includes(".")) {
        const lastDotIndex = fileName.lastIndexOf(".");
        if (lastDotIndex !== -1) {
          filename = fileName.slice(0, lastDotIndex);
          extension = fileName.slice(lastDotIndex + 1).toLowerCase(); // Ensure extension is lower case
        }
      }

      return (
        <View key={index} style={{ padding: 0 }}>
          {renderFileIcon(extension, filename, file)}
        </View>
      );
    });
  };

  const renderFileIcon = (extension, filename, file) => {
    const iconMap = {
      jpg: file.type === "image" && file.src ? (
        <Image source={{ uri: file.src }} style={styles.image} />
      ) : null,
      jpeg: file.type === "image" && file.src ? (
        <Image source={{ uri: file.src }} style={styles.image} />
      ) : null,
      png: file.type === "image" && file.src ? (
        <Image source={{ uri: file.src }} style={styles.image} />
      ) : null,
      gif: file.type === "image" && file.src ? (
        <Image
          source={{ uri: file.src }}
          style={styles.image}
        />
      ) : null,
      pdf: <MaterialIcons name="picture-as-pdf" size={24} color="#D2232A" />,
      doc: <MaterialCommunityIcons name="file-word" size={24} color="#2B579A" />,
      docx: <MaterialCommunityIcons name="file-word" size={24} color="#2B579A" />,
      xls: <MaterialCommunityIcons name="file-excel" size={24} color="#217346" />,
      xlsx: <MaterialCommunityIcons name="file-excel" size={24} color="#217346" />,
      csv: <MaterialIcons name="grid-view" size={24} color="#FF9800" />,
    };
  
    const isImage = file.type === "image" && file.src && typeof file.src === "string";
  
    return (
      <View style={styles.fileContainer}>
        {isImage ? (
          <View style={styles.imageWrapper}>
            {iconMap[extension]}
            <TouchableOpacity
              onPress={() =>
                handleDownload(announcement.id, "Announcement", file.fileName)
              }
              style={styles.downloadButton}
            >
              <MaterialIcons name="download" size={24} color="#7292CF" />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.fileWrapper}>
            {iconMap[extension] || (
              <MaterialIcons name="insert-drive-file" size={24} color="#9E9E9E" />
            )}
            <Text style={styles.fileName}>{filename}</Text>
            <TouchableOpacity
              onPress={() =>
                handleDownload(announcement.id, "Announcement", file.fileName)
              }
              style={styles.downloadButton}
            >
              <MaterialIcons name="download" size={24} color="#7292CF" />
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };
  

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
  const handleDownload = async (id, type, filename) => {
    const uri = `http://103.62.146.210:83/api/${ApiKey.downloadAttachment}/${id}/${type}/${filename}`; // Construct the URI from the API key

    try {
      const response = await authAxios.get(uri, { responseType: "blob" });

      // Check if the response is okay
      if (response.status !== 200) {
        throw new Error(`Error fetching file: ${response.statusText}`);
      }

      // Log the download result
      // console.log(response, "result");

      const authToken = response.config.headers.Authorization;
      const result = await FileSystem.downloadAsync(
        uri,
        FileSystem.documentDirectory + filename,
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
          setProgress(progress);
        }
      );

      // Log the download result
      // console.log(result, "Download result");

      // Extract the content type from the response headers
      const contentType =
        result.headers["content-type"] || result.headers["Content-Type"];
      const mimeType = contentType;

      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Download Complete",
          body: `${filename} has been downloaded successfully.`,
        },
        trigger: null,
      });
      // Save the downloaded file
      await saveFile(result.uri, filename, mimeType);
      Alert.alert(
        "Download Complete",
        `${filename} has been downloaded and saved successfully.`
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
  const navigation = useNavigation();
  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.backgroundcard}>
          <View style={styles.detailscard}>
            <View style={styles.detailsheader}>
              <Text
                style={styles.detailstitle}
              >{`${announcement.englishTranslate} - ${announcement.tamilTranslate}`}</Text>
            </View>

            <View style={styles.detailsContainer}>
              <View style={styles.infoContainer}>
                <MaterialIcons name="calendar-today" size={14} color="gray" />
                <Text style={styles.infoText}>{announcementDate}</Text>
              </View>
            </View>
           
            {announcement?.files?.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>Attachments</Text>
                {renderFileContent()}
              </>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },

  container: {
    flexGrow: 1,
  },

  /*detailscard: {
    marginTop: 80,
    backgroundColor: "white",
    borderRadius: 12,
    padding: 8,
    marginVertical: 10,
    //marginHorizontal: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },*/
  detailscard: {
    marginTop: 80,
    //backgroundColor: "white",
    //borderRadius: 12,
    padding: 8,
    marginVertical: 10,
    //marginHorizontal: 15,
   // shadowColor: "#000",
    //shadowOffset: { width: 0, height: 2 },
    //shadowOpacity: 0.2,
    //shadowRadius: 6,
   // elevation: 5,
  },
  detailsheader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15, // Adjusted margin for better spacing
  },
  detailstitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  
  detailsContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  infoContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 15,
  },
  infoText: {
    fontSize: 12,
    color: "gray",
    marginLeft: 5,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8, // Increased margin for space
    marginTop: 20, // Adjusted for consistent section spacing
  },
  
  overviewText: {
    fontSize: 14,
    color: "gray", // Ensured text color consistency
    marginTop: 8,
  },
  backgroundcard: {
    flex: 1,
    marginTop: -10,
    backgroundColor: "white",
    // borderRadius: 20,
    padding: 10, // Adjusted padding for more content space
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
    height: "100%",
  },
  fileContainer: {
    marginVertical: 8,
    flexDirection: "row", // Set row direction for side-by-side alignment
    alignItems: "center", // Align items vertically in the center
    width: "100%",
  },
  imageWrapper: {
    flexDirection: "row", // Align items horizontally
    justifyContent: "space-between", // Space between image and button
    alignItems: "center", // Align items vertically
    width: "100%", // Full width container
   // paddingHorizontal: 8, // Add padding for a clean look
  },
  image: {
    width: "80%",
    height: 250,
    resizeMode: "contain",
    borderRadius: 8,
  },
  downloadButton: {
   // alignSelf: "flex-end", // Align the button to the end of the container
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 8,
    marginTop: 8, // Add some spacing from the content above
    elevation: 3,
  },
  fileWrapper: {
    marginLeft: 16, // Add spacing between the image and the file details
    flex: 1, // Allow the file details to take up the remaining space
  },
  fileName: {
    marginTop: 8,
    fontSize: 14,
    color: "#333",
    textAlign: "left", // Align text to the left
  },
});

export default DetailsScreen;
