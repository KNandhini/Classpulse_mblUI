import React, { useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  ActivityIndicator,
} from "react-native";
//import Feather from "react-native-vector-icons/Feather";
import { Feather } from '@expo/vector-icons';

import { fetchFileData } from "../functions/fetchFileDta";

const ImageViewer = ({ icon, data, fileName, attachmentId }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [imageUri, setImageUri] = useState(null);
  const [loading, setLoading] = useState(false);

  const showImage = async () => {
    try {
      setLoading(true);
      //   console.log(fileName, attachmentId);
      //   const filePath = await fetchFileData(fileName, attachmentId);
      setImageUri(data?.src);
      setModalVisible(true);
    } catch (error) {
      console.error("Error fetching image:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <TouchableOpacity style={styles.container} onPress={showImage}>
        {icon && icon()}
        <Text style={styles.fileName}>{data.fileName}</Text>
        <View style={[styles.button]}>
          <Feather name="image" size={20} color="gray" style={styles.icon} />
        </View>
      </TouchableOpacity>

      <Modal
        animationType="slide"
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
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.image} />
          ) : (
            <Text style={styles.errorText}>Unable to load image</Text>
          )}
        </View>
      </Modal>
    </>
  );
};

export default ImageViewer;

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
  image: {
    width: "90%",
    height: "70%",
    resizeMode: "contain",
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
