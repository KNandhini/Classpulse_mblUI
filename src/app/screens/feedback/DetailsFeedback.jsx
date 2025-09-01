// DetailsScreen.js
import { useNavigation, useRoute } from "@react-navigation/native";
import dayjs from "dayjs";
import React from "react";
import { ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
//import Icon from "react-native-vector-icons/MaterialIcons";
import { MaterialIcons } from '@expo/vector-icons';
const DetailsScreen = () => {
  const route = useRoute();
  const { feedback } = route.params;
  const feedbackDate = dayjs(feedback.createdDate).format("DD-MMM-YYYY");
  const navigation = useNavigation();
  
  // Filter out empty values
 // const filteredChiefGuests = chiefGuests.filter(guest => guest);
  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
      
    <View style={styles.backgroundcard}>
      <View style={styles.detailscard}>
        <View style={styles.detailsheader}>
          <Text
            style={styles.detailstitle}
          >{`${feedback.studentRollNo} - ${feedback.studentName}`}</Text>
          
        </View>
        
        
        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Assigned by</Text>
          <Text style={styles.overviewText}>{feedback.facultyName}</Text>
        </View>

        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.overviewText}>{feedback.feedback}</Text>
        </View>

        <View style={styles.infoContainer}>
          <MaterialIcons name="calendar-today" size={14} color="gray" />
          <Text style={styles.infoText}>{feedbackDate}</Text>
        </View>
       
      </View>
    </View>
    </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    

  },
 
  container: {
    flexGrow: 1,

    //padding: 20,
  },
 /* headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

  },
  headerTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  headerDone: {
    color: "white",
    fontSize: 16,
  },*/
  detailscard: {
   
    backgroundColor: "white",
    borderRadius: 10,
    padding: 15,
    margin: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    
  },
  detailsheader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  detailstitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
 
  
  infoContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 15,
  },
  infoText: {
    fontSize: 14,
    color: "gray",
    marginLeft: 5,
  },
  detailsContainer: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 14,
    //fontWeight: '600',
    color: 'black',
    marginBottom: 4,
    fontWeight: "bold",
  },
  overviewText: {
    fontSize: 14,
    color: 'gray',
    marginBottom: 8,
  },
  backgroundcard: {
    flex: 1,
   marginTop: 58,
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
});

export default DetailsScreen;
