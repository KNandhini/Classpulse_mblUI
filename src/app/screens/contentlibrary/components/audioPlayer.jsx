import { Audio } from "expo-av";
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
import { fetchFileData } from "../functions/fetchFileDta";

const AudioPlayer = ({ icon, data, fileName, attachmentId }) => {
  const [sound, setSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(false);

  const playAudio = async () => {
    try {
      setLoading(true);
      // console.log(fileName, attachmentId);
      const filePath = await fetchFileData(fileName, attachmentId);
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: filePath },
        { shouldPlay: true }
      );
      setSound(newSound);
      setIsPlaying(true);

      newSound.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) {
          setIsPlaying(false);
        }
      });
    } catch (error) {
      console.error("Error playing audio:", error);
    } finally {
      setLoading(false);
    }
  };

  const stopAudio = async () => {
    if (sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
      setSound(null);
      setIsPlaying(false);
    }
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={isPlaying ? stopAudio : playAudio}
    >
      {icon && icon()}
      <Text style={styles.fileName}>{data.fileName}</Text>
      {loading ? (
        <View style={[styles.button]}>
          <ActivityIndicator size="small" color="#007AFF" />
        </View>
      ) : (
        <TouchableOpacity
          style={[styles.button]}
          onPress={isPlaying ? stopAudio : playAudio}
        >
          <Feather
            name={isPlaying ? "pause-circle" : "play"}
            size={20}
            color={isPlaying ? "blue" : "gray"}
            style={styles.icon}
          />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

export default AudioPlayer;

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
    // paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    // borderWidth: 1,
    width: "12%",
  },
  text: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
