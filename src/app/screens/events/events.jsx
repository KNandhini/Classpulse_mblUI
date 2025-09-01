import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator, ScrollView, StatusBar, StyleSheet,
  Text, TouchableOpacity, View
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { eventsReq } from "../../../api/eventsapi/eventrequest";
import { setEvents } from "../../redux/slices/eventslice";
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import customParseFormat from 'dayjs/plugin/customParseFormat';
const Events = () => {
  const [activeTab, setActiveTab] = useState("Upcoming Events");
  const [currentTab, setCurrentTab] = useState("Upcoming Events");
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const upcomingEvents = useSelector((state) => state.events.upcomingEvents);
  const closedEvents = useSelector((state) => state.events.closedEvents);

  useEffect(() => {
    
    fetchEvents("upcoming");
  }, [dispatch]);

  const fetchEvents = async (type) => {
 
    setLoginErrMsg("");
    setLoginLoading(true);
    try {
      const res = await eventsReq(type);
      const events = res.data;
      dispatch(setEvents({ type, events }));
      if (events?.length <= 0) {
        const message =
          type === "upcoming"
            ? `No upcoming events found`
            : `No closed events found`;
        setLoginErrMsg(message);
      }
    } catch (error) {
      setLoginErrMsg(error.message);
    } finally {
      setLoginLoading(false);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentTab(tab);
    fetchEvents(tab === "Upcoming Events" ? "upcoming" : "pastevent");
  };
  const borderColors = ["#4CAF50", "#F44336", "#9C27B0", "#2196F3", "#FF9800", "#E91E63", "#3F51B5"];
  dayjs.extend(isSameOrAfter);
dayjs.extend(customParseFormat);
  const renderEvents = (eventsList, isUpcoming) => {

    // Filter dates only if it's for upcoming events
    /*const filteredEvents = isUpcoming
      ? eventsList.filter((event) => {
        const currentDate = dayjs().startOf('day');
        const eventDate = dayjs(event.eventData.eventDate, "M/D/YYYY");
        return eventDate.isSameOrAfter(currentDate, 'day');
      })
      : eventsList;*/
      const filteredEvents = isUpcoming
      ? (Array.isArray(eventsList) ? eventsList : []).filter((event) => {
        const currentDate = dayjs().startOf('day');
        const eventDate = dayjs(event.eventData.eventDate, "M/D/YYYY");
        return eventDate.isSameOrAfter(currentDate, 'day');
      })
    : Array.isArray(eventsList) ? eventsList : [];

    if (filteredEvents?.length === 0) {
      return <Text style={styles.errorText}>No upcoming events found</Text>;
    }
    return filteredEvents.map((event, index) => {
      const eventDate = dayjs(event.eventData.eventDate, "M/D/YYYY");
      const date = eventDate.format("DD");
      const month = eventDate.format("MMM");
      const borderColor = borderColors[index % borderColors.length];

      return (
        <View key={index} style={styles.card}>
          <View style={[styles.verticalLine, { backgroundColor: borderColor }]} />
          <View style={styles.dateContainer}>
            <Text style={styles.dateText}>{date}</Text>
            <Text style={styles.monthText}>{month}</Text>
          </View>
          <View style={styles.contentContainer}>
            <TouchableOpacity>
              <Text style={styles.titleText}>{`${event.eventData.eventName} - ${event.eventData.topic}`}</Text>
            </TouchableOpacity>
            {/*<Text style={styles.descriptionText}>{event.description}</Text>*/}
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('EventsDetails', { event, tab: activeTab, })}>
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
          <>
            <View style={styles.tabContainer}>
              <TouchableOpacity
                style={styles.tab}
                onPress={() => handleTabChange("Upcoming Events")}
              >
                <Text style={activeTab === "Upcoming Events" ? styles.activeTabText : styles.tabText}>
                  Upcoming Events
                </Text>
                {activeTab === "Upcoming Events" && <View style={styles.underline} />}
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.tab}
                onPress={() => handleTabChange("Closed Events")}
              >
                <Text style={activeTab === "Closed Events" ? styles.activeTabText : styles.tabText}>
                  Closed Events
                </Text>
                {activeTab === "Closed Events" && <View style={styles.underline} />}
              </TouchableOpacity>
            </View>

            {loginLoading ? (
              <ActivityIndicator
                size="large"
                color="#7292CF"

              />
            ) : activeTab === "Upcoming Events" ? (
              renderEvents(upcomingEvents, true)
            ) : (
              renderEvents(closedEvents, false)
            )}

          </>
          {!!loginErrMsg ? <Text style={styles.errorText}>{loginErrMsg}</Text> : null}
        </View>

      </ScrollView>
    </View>
  );
};


const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    //backgroundColor: "#7292CF",
  },
  
  container: {
    flexGrow: 1,
   
  },
  
  backgroundcard: {
    flex: 1,
    
    marginTop: 40,
    backgroundColor: "white",
    //borderRadius: 10,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    height: "100%",
  },
  
  tabContainer: {
    flexDirection: "row", // Align children in a row
    justifyContent: "space-around", // Distribute space between tabs
    alignItems: "center",
    paddingHorizontal: 20, // Balanced padding to fit the mobile screen
    paddingVertical: 10,
  },
  tab: {
    alignItems: "center",
    justifyContent: "center", // Center the text in each tab
    paddingVertical: 10, // Adds more space inside the tab
    paddingHorizontal: 20, // Balanced horizontal padding
    // alignItems: "center", // Center the text inside the tab
    // paddingBottom: 10, // Add some padding at the bottom for the underline
    // display: "flex",
  },
  tabText: {
    color: "#888", // Text color for inactive tab
    fontSize: 16,
  },
  activeTabText: {
    color: "#000", // Text color for active tab
    fontSize: 16,
    fontWeight: "bold",
  },
  underline: {
    marginTop: 5,
    height: 2,
    width: "100%", // Make the underline as wide as the text
    backgroundColor: "#7292CF", // Underline color
  },
  verticalLine: {
    width: 5,
    height: "100%",
    borderRadius: 2.5,
    marginRight: 10,
  },
  card: {
    flexDirection: "row",
    padding: 10,
    margin: 5,
    backgroundColor: "white",
    borderRadius: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    borderRadius:10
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
    color:"black"
  },
  /*descriptionText: {
    fontSize: 14,
    color: "grey",
  },*/
  icon: {
    alignSelf: "center",
    color: "#7292CF",
    marginTop:10
  },
  errorText: {
    color: "black",
    marginBottom: 20,
    fontSize:18,
    textAlign:"center"
  },
 /* loadingIndicator: {
    position: "absolute",
    alignSelf: "center",
    zIndex: 1, // Ensure the loading indicator is on top
   // top: 140, // Position indicator above the calendar
  },*/
  
});

export default Events;