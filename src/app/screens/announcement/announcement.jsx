import React, { useEffect, useState } from "react";
import {
  ActivityIndicator, ScrollView, StatusBar, StyleSheet,
  Text, TouchableOpacity, View
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import dayjs from 'dayjs';


import { useDispatch, useSelector } from "react-redux";
import { AnnouncementsReq } from "../../../api/announcementapi/announcement";
import { MaterialIcons } from "@expo/vector-icons";
import { announcement } from "../../redux/slices/announcementslice";

const Announcement = ({route}) => {
  const { msgType } = route.params || {};
  const announcementList = useSelector(
    (state) => state.announcement.announcementList
  );
  
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const navigation = useNavigation();
  const dispatch = useDispatch();

  useEffect(() => {
    fetchAnnouncements();
  }, [dispatch]);

  const fetchAnnouncements = async () => {

    setLoginErrMsg("");
    setLoginLoading(true);
    try {
      const res = await AnnouncementsReq();
      dispatch(announcement(res.data));
      if (res.data.length <= 0) {
        setLoginErrMsg("No announcements found");
      }
    } catch (error) {
      setLoginErrMsg(error.message);
    } finally {
      setLoginLoading(false);
    }
  };

  const borderColors = [
    "#4CAF50",
    "#F44336",
    "#9C27B0",
    "#2196F3",
    "#FF9800",
    "#E91E63",
    "#3F51B5",
  ];
  const renderEvents = (announcementsList) => {
    return announcementsList.map((announcement, index) => {
      const announcementDate = dayjs(
        announcement.announcementDate,
        "YYYY/MM/DD"
      );
      const date = announcementDate.format("DD");
      const month = announcementDate.format("MMM");
      const borderColor = borderColors[index % borderColors.length];

      return (
        <View key={index} style={styles.card}>
          <View
            style={[styles.verticalLine, { backgroundColor: borderColor }]}
          />
          <View style={styles.dateContainer}>
            <Text style={styles.dateText}>{date}</Text>
            <Text style={styles.monthText}>{month}</Text>
          </View>
          <View style={styles.contentContainer}>
            <TouchableOpacity>
              <Text style={styles.titleText}>
                {announcementList[0].englishTranslate}
              </Text>
              <Text style={styles.titleText}>
                {announcementList[0].tamilTranslate}
              </Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('AnnouncementDetails',{announcement:announcementList[0]})}>
            <MaterialIcons name="arrow-forward" size={24} style={styles.icon} />
          </TouchableOpacity>
        </View>
      );
    });
  };

  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
        
        <View style={styles.backgroundcard}>
      
            {loginLoading ? (
              <ActivityIndicator
                size="large"
                color="#7292CF"
                style={styles.loadingIndicator}
              />
            ) : (
              <>
                {!!loginErrMsg ? (
                  <Text style={styles.errorText}>{loginErrMsg}</Text>
                ) : (
                  renderEvents(announcementList)
                )}
              </>
            )}
         
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
   // backgroundColor: "#7292CF",
    //marginTop: 20

  },  
  container: {
    flexGrow: 1,    
  },
 
  backgroundcard: {
    //flex: 1,
    marginTop: 55,
    backgroundColor: "white",
    //borderRadius: 20,
    padding: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    height: "100%",
  },
  

  verticalLine: {
    width: 5,
    height: "100%",
    borderRadius: 2.5,
    marginRight: 10,
  },
  card: {
    flexDirection: "row",
    padding: 0,
    margin: 10,
    backgroundColor: "white",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  dateContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingRight: 10,
    borderRightWidth: 1, // Set the width of the right border
    borderRightColor: "gray", // Set the color of the right border
  },
  dateText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  monthText: {
    fontSize: 14,
    color: "grey",
  },
  contentContainer: {
    padding: 10,
    flex: 1,
    paddingRight: 10,
  },
  titleText: {
    fontSize: 14,
    fontWeight: "bold",
    //color: "#7292CF",
    color: "black",
    marginBottom: 20,
  },
  /*descriptionText: {
    fontSize: 14,
    color: "grey",
  },*/
  icon: {
    alignSelf: "center",
    color: "#7292CF",
    marginTop: 10,
  },
  errorText: {
    color: "black",
    marginBottom: 20,
    fontSize: 18,
    textAlign: "center",
    marginTop:20
  },
});

export default Announcement;
