import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
//import Icon from "react-native-vector-icons/MaterialIcons";
//import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { authAxios } from "../../../api/config";
import { ApiKey } from "../../../api/endpoint";
import * as FileSystem from "expo-file-system";
//import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import AudioPlayer from "./components/audioPlayer";
import DocumentViewer from "./components/documentViewer";
import ImageViewer from "./components/imageViewer";
import VideoPlayer from "./components/videoPlayer";
//import * as MediaLibrary from 'expo-media-library';
import * as Notifications from "expo-notifications";

const ViewAttachments = ({ route }) => {
  const { data, attachmentId } = route.params;
  const [attachments, setAttachments] = useState([]);
  const [loading, setLoading] = useState(true); // Set loading to true initially
  const [progress, setProgress] = useState(0); // State to manage progress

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
  useEffect(() => {
    const processAttachments = async () => {
      const processedData = [];

      for (const file of data) {
        let attachment;

        if (file.blobData && file.blobData.length > 0) {
          const base64 = `data:image/png;base64,${file.blobData}`;
          attachment = { type: "image", src: base64, fileName: file.fileName };
        } else {
          attachment = { type: "file", fileName: file.fileName, id: file.id }; // Assuming each file has an ID
        }

        const fileType = getFileType(file.fileName);
        attachment.fileType = fileType;

        processedData.push(attachment);
      }

      setAttachments(processedData);
      setLoading(false);
    };

    processAttachments();
  }, [data]);

  const getFileType = (fileName) => {
    const extension = fileName.split(".").pop().toLowerCase();

    switch (extension) {
      case "mp3":
      case "wav":
      case "ogg":
        return "audio";
      case "mp4":
      case "avi":
      case "mov":
        return "video";
      default:
        return "document";
    }
  };

  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <View style={{ height: 60 }} />

      <ScrollView contentContainerStyle={styles.container}>
        {loading ? (
          <Text>Loading...</Text>
        ) : (
          attachments.map((item, index) => {
            // console.log(item?.fileType);
            const fileType = !!item?.src ? "image" : item?.fileType;
            return (
              <View
                key={index}
                style={[styles.fileContainer, { backgroundColor: "#ffffff" }]}
              >
                {fileType === "audio" && (
                  <AudioPlayer
                    icon={() => (
                      <MaterialCommunityIcons
                        name={getItemIcon(item.fileType)}
                        size={24}
                        color="#333"
                      />
                    )}
                    data={item}
                    fileName={item.fileName}
                    attachmentId={attachmentId}
                  />
                )}
                {fileType === "image" && (
                  <ImageViewer
                    icon={() => (
                      <Image
                        source={{ uri: item.src }}
                        style={styles.imagePreview}
                      />
                    )}
                    data={item}
                    fileName={item.fileName}
                    attachmentId={attachmentId}
                  />
                )}
                {fileType === "video" && (
                  <VideoPlayer
                    icon={() => (
                      <MaterialCommunityIcons
                        name={getItemIcon(item.fileType)}
                        size={24}
                        color="#333"
                      />
                    )}
                    data={item}
                    fileName={item.fileName}
                    attachmentId={attachmentId}
                  />
                )}
                {fileType === "document" && (
                  <DocumentViewer
                    icon={() => (
                      <MaterialCommunityIcons
                        name={getItemIcon(item.fileType)}
                        size={24}
                        color="#333"
                      />
                    )}
                    data={item}
                    fileName={item.fileName}
                    attachmentId={attachmentId}
                  />
                )}
              </View>
            );
          })
        )}
      </ScrollView>
    </View>
  );
};

const getItemIcon = (fileType) => {
  switch (fileType) {
    case "document":
      return "file-document";
    case "audio":
      return "music-note";
    case "video":
      return "filmstrip";
    default:
      return "help-circle-outline";
  }
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    padding: 5,
  },
  fileContainer: {
    paddingHorizontal: 8,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  imagePreview: {
    width: 50,
    height: 50,
    borderRadius: 5,
  },
  fileName: {
    marginLeft: 15,
    fontSize: 16,
    color: "black",
    flex: 1,
  },
});

export default ViewAttachments;
