import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import React from "react";

const LoadingView = () => {
  return (
    <View style={{ paddingTop: 80, flex: 1 }}>
      <View style={{ alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator color={"blue"} />
        <Text>Loading feedback...</Text>
      </View>
    </View>
  );
};

export default LoadingView;

const styles = StyleSheet.create({});
