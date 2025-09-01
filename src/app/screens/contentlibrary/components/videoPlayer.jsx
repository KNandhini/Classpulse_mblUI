import React, { useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from "react-native";
import { Video } from "expo-av";
//import Feather from "react-native-vector-icons/Feather";
import { Feather } from '@expo/vector-icons';
import { fetchFileData } from "../functions/fetchFileDta";

const VideoPlayer = ({ icon, data, fileName, attachmentId }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [videoUri, setVideoUri] = useState(null);
  const [loading, setLoading] = useState(false);

  const showVideo = async () => {
    try {
      setLoading(true);
      // console.log(fileName, attachmentId);
      const filePath = await fetchFileData(fileName, attachmentId);
      setVideoUri(filePath);
      setModalVisible(true);
    } catch (error) {
      console.error("Error fetching video:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <TouchableOpacity style={styles.container} onPress={showVideo}>
        {icon && icon()}
        <Text style={styles.fileName}>{data.fileName}</Text>
        {loading ? (
          <View style={[styles.button]}>
            <ActivityIndicator size="small" color="#007AFF" />
          </View>
        ) : (
          <View style={[styles.button]}>
            <Feather name="play" size={20} color="gray" style={styles.icon} />
          </View>
        )}
      </TouchableOpacity>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setModalVisible(false)}
          >
            <Feather name="x" size={24} color="white" />
          </TouchableOpacity>
          {videoUri ? (
            <Video
              source={{ uri: videoUri }}
              style={styles.video}
              useNativeControls
              resizeMode="contain"
              shouldPlay
            />
          ) : (
            <Text style={styles.errorText}>Unable to load video</Text>
          )}
        </View>
      </Modal>
    </>
  );
};

export default VideoPlayer;

const styles = StyleSheet.create({
  fileName: {
    marginLeft: 15,
    fontSize: 16,
    color: "black",
    flex: 1,
  },

  container: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 4,
    borderRadius: 8,
    width: "12%",
  },
  icon: {},
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  video: {
    width: "90%",
    height: "70%",
    borderRadius: 10,
  },
  closeButton: {
    position: "absolute",
    top: 40,
    right: 20,
    zIndex: 1,
  },
  errorText: {
    color: "white",
    fontSize: 16,
  },
});
