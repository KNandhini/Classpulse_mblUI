import { Image, StyleSheet, Text, View } from "react-native";
import React from "react";
const logo = require("../../../assets/feedbackSmiles/TptLogo.png");

const FeedbackCompletedView = () => {
  return (
    <View
      style={{
        flex: 1,
        paddingVertical: 20,
        paddingTop: 60,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View style={{ height: 200, width: "100%" }}>
        <Image
          source={logo}
          resizeMode="contain"
          style={{ width: "100%", height: "100%" }}
        />
      </View>
      <Text style={{ fontSize: 20, fontWeight: "semibold" }}>
        Feedback status "Completed"
      </Text>
    </View>
  );
};

export default FeedbackCompletedView;

const styles = StyleSheet.create({});
