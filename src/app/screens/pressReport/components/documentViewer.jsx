import React, { useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
//import Feather from "react-native-vector-icons/Feather";
import { Feather } from '@expo/vector-icons';

import { handleDownload } from "../functions/downloadFile";

const DocumentViewer = ({ icon, data, fileName, attachmentId }) => {
  const [loading, setLoading] = useState(false);

  const downloadDoc = async () => {
    try {
      debugger;
      setLoading(true);
      // console.log(fileName, attachmentId, "----------");

      const res = await handleDownload(fileName, attachmentId);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <TouchableOpacity style={styles.container} onPress={downloadDoc}>
        {icon && icon()}
        <Text style={styles.fileName}>{data.fileName}</Text>
        {loading ? (
          <View style={[styles.button]}>
            <ActivityIndicator size="small" color="#007AFF" />
          </View>
        ) : (
          <View style={[styles.button]}>
            <Feather
              name="download"
              size={20}
              color="gray"
              style={styles.icon}
            />
          </View>
        )}
      </TouchableOpacity>
    </>
  );
};

export default DocumentViewer;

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
    paddingHorizontal: 10,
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
  document: {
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
