import React, { useCallback, useEffect,useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Alert,
} from "react-native";
import { authAxios } from "../../../api/config";
import { ApiKey } from "../../../api/endpoint";
import * as Notifications from "expo-notifications";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { FAB } from "react-native-paper";
//import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { MaterialCommunityIcons } from '@expo/vector-icons';

import DocumentViewer from "./components/documentViewer";
import ImageViewer from "./components/imageViewer";

const InfoGalore = () => {
  const navigation = useNavigation();
  const [roleName, setRoleName] = useState(null);
  const [attachments, setAttachments] = useState([]);
  const [processedAttachments, setProcessedAttachments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const hasFetchedOnce = useRef(false);

  const fetchInfoGalore = useCallback(async () => {
    setLoading(true);
    try {
      const localRoleName = await AsyncStorage.getItem("roleName");
      setRoleName(localRoleName);
 
      const type = "InfoGalore";
      const response = await authAxios.get(`${ApiKey.viewAttachments}/0/${type}`);
      setAttachments(response.data);
    } catch (error) {
      setLoginErrMsg(error.message);
      console.error(error);
    } finally{
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    /*useCallback(() => {
      if (!hasFetchedOnce.current) {
        fetchInfoGalore();
        hasFetchedOnce.current = true;
      }
    }, [fetchInfoGalore])*/
    useCallback(() => {
      // Always call fetchInfoGalore when the page is focused
      fetchInfoGalore();
    }, [fetchInfoGalore])
  );

  useEffect(() => {
    const processAttachments = () => {
      const processedData = attachments.map((file) => {
        const { blobData, fileName } = file;
        if (blobData && blobData.length > 0) {
          return { type: "image", src: `data:image/png;base64,${blobData}`, fileName };
        } else {
          const fileType = getFileType(fileName);
          return { type: fileType, fileName };
        }
      });
      setProcessedAttachments(processedData);
      setLoading(false);
    };

    if (attachments.length > 0) {
      processAttachments();
    }
  }, [attachments]);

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

  const handleAddDepartmentEvent = () => {
    navigation.navigate("AddInfoGalore");
  };

  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        {loading ? (
          <Text>Loading...</Text>
        ) : (
          processedAttachments.map((item, index) => (
            <View
              key={index}
              style={[styles.fileContainer, { backgroundColor: "#ffffff" }]}
            >
              {item.type === "image" && (
                <ImageViewer
                  icon={() => (
                    <Image
                      source={{ uri: item.src }}
                      style={styles.imagePreview}
                    />
                  )}
                  data={item}
                  fileName={item.fileName}
                  attachmentId={0}
                />
              )}
              {item.type === "document" && (
                <DocumentViewer
                  icon={() => (
                    <MaterialCommunityIcons
                      name={getItemIcon(item.type)}
                      size={24}
                      color="#333"
                    />
                  )}
                  data={item}
                  fileName={item.fileName}
                  attachmentId={0}
                />
              )}
            </View>
          ))
        )}
      </ScrollView>
      {roleName === "Faculty" && (
        <TouchableOpacity>
          <FAB
            style={styles.fab}
            icon="plus"
            color="white"
            onPress={handleAddDepartmentEvent}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const getItemIcon = (fileType) => {
  switch (fileType) {
    case "document":
      return "file-document";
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
    top:"10%"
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
  fab: {
    position: "absolute",
    margin: 20,
    right: 0,
    bottom: 10,
    backgroundColor: "#7292CF",
  },
});

export default InfoGalore;
