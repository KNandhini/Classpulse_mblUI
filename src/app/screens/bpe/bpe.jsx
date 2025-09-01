import { AntDesign, MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import CheckBox from "expo-checkbox";
import dayjs from "dayjs";


import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert, ScrollView, StatusBar, StyleSheet,
  Text, TouchableOpacity, View
} from "react-native";
import { FAB } from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";
import { bpeReq } from "../../../api/bpeapi/bpe";
import { setBpe } from "../../redux/slices/bpeslice";


const Bpe = ({ route }) => {
  const [LoginFacultyName, setloginFacultyName] = useState("");
  const { msgType } = route.params || {};
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [selectedBpe, setSelectedBpe] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const dispatch = useDispatch();
    const [selectedTab, setSelectedTab] = useState("Pending");
  
  const bpeList = useSelector((state) => state.bpe.bpedata);
  const principalBpeList = bpeList.filter(bpe => 
    bpe.currentFileQueueStatus === ("Principal")

);
const approvedTaskList = bpeList.filter(   (bpe) => bpe.currentFileQueueStatus === "Approved" );

console.log(principalBpeList,"bpeList");
  const [roleName, setRoleName] = useState(null);
  const navigation = useNavigation();
  useEffect(() => {
    
    fetchBpe();
  }, [dispatch]);

  useEffect(() => {
    const getRoleName = async () => {
      const localroleName = await AsyncStorage.getItem("roleName");
      setRoleName(localroleName);
    };

    getRoleName();
  }, []);
  useFocusEffect(
    useCallback(() => {
      fetchBpe();
    }, [])
  );

  const fetchBpe = async () => {
    setLoginErrMsg("");
    setLoginLoading(true);
    try {
      const res = await bpeReq();
      dispatch(setBpe(res.data));
      const Name = await AsyncStorage.getItem("username");
      setloginFacultyName(Name);
    } catch (error) {
      setLoginErrMsg(error.message);
    } finally {
      setLoginLoading(false);
    }
  };

  

 

  /*const toggleSelectBpe = (bpeId) => {
    setSelectedBpe((prev) =>
      prev.includes(bpeId)
        ? prev.filter((id) => id !== bpeId)
        : [...prev, bpeId]
    );
  };*/
  
  const borderColors = [
    "#4CAF50",
    "#F44336",
    "#9C27B0",
    "#2196F3",
    "#FF9800",
    "#E91E63",
    "#3F51B5",
  ];
  const renderBpe = () => {
    let listToDisplay = [];
    
        if (selectedTab === "Approved") {
          listToDisplay = approvedTaskList;
        } else if (selectedTab === "Pending") {
          listToDisplay = principalBpeList;
        } 
    
        if (listToDisplay .length === 0) {
          return <Text style={styles.errorText}>No Bpe found</Text>;
        }
    
        return listToDisplay .map((bpe, index) => {
    
      const date = dayjs(bpe.formDate).format("DD");
      const month = dayjs(bpe.formDate).format("MMM");
      const isSelected = selectedBpe.includes(bpe.id);
      const borderColor = borderColors[index % borderColors.length];
      return (
        <View style={styles.cardRow} key={bpe.refNo}>
          
          <View
            style={[
              styles.card,
            ]}
          >
            <View
              style={[styles.verticalLine, { backgroundColor: borderColor }]}/>
            <View style={styles.dateContainer}>
              <Text style={styles.dateText}>{date}</Text>
              <Text style={styles.monthText}>{month}</Text>
            </View>
            <View style={styles.contentContainer}>
              <TouchableOpacity>
                <Text
                  style={styles.titleText}
                >{`${bpe.doteReference} - ${bpe.currentFileQueueStatus}`}</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("BpeDetails", { bpe ,LoginFacultyName})
              }
            >
              <MaterialIcons
                name="arrow-forward"
                size={24}
                style={styles.icon}
              />
            </TouchableOpacity>
          </View>
        </View>
      );
    });
  };

  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container}>
                  <View style={styles.backgroundcard}>
                    <View style={styles.tabContainer}>
                      <TouchableOpacity
                        style={styles.tab}
                        onPress={() => setSelectedTab("Pending")}
                      >
                        <Text
                          style={
                            selectedTab === "Pending" ? styles.activeTabText : styles.tabText
                          }
                        >
                          Pending
                        </Text>
                        {selectedTab === "Pending" && <View style={styles.underline} />}
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.tab}
                        onPress={() => setSelectedTab("Approved")}
                      >
                        <Text
                          style={
                            selectedTab === "Approved"
                              ? styles.activeTabText
                              : styles.tabText
                          }
                        >
                          Approved
                        </Text>
                        {selectedTab === "Approved" && <View style={styles.underline} />}
                      </TouchableOpacity>
                    </View>
            
                    {loginLoading ? (
                      <ActivityIndicator size="large" color="#7292CF" style={styles.loader} />
                    ) : loginErrMsg ? (
                      <Text style={styles.errorText}>{loginErrMsg}</Text>
                    ) : (
                      renderBpe()
                    )}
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
  },
  
  backgroundcard: {
    flex:1,
    marginTop: 58,
    backgroundColor: "white",
    //borderRadius: 20,
    padding: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    height: "100%",
   
  },

  selectAllContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    justifyContent: "space-between",
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  tabContainer: {
    flexDirection: "row", // Align children in a row
    justifyContent: "space-around", // Distribute space between tabs
    alignItems: "center",
    paddingHorizontal: 20, // Balanced padding to fit the mobile screen
    paddingVertical: 10,
  },
  deleteButton: {
    marginLeft: "auto",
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
    margin: 0,
    backgroundColor: "white",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    alignItems: "center",
  width: "100%",
  },
  facultycard: {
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
    alignItems: "center",
    width: "90%",
  },
  dateContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingRight: 10,
    borderRightWidth: 1,
    borderRightColor: "gray",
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
    color: "black",
  },
  icon: {
    alignSelf: "center",
    color: "#7292CF",
    // marginTop: 10,
  },
  errorText: {
    color: "black",
    marginBottom: 20,
    fontSize: 18,
    textAlign: "center",
  },
  /*noBpeText: {
    textAlign: "center",
    fontSize: 18,
    color: "grey",
  },*/
  fab: {
    position: "absolute",
    margin: 16,
    right: 0,
    bottom: 30,
    backgroundColor: "#7292CF",
    color: "white",
  },
  checkbox: {
    marginLeft: 5,
  },
  singlecheckbox: {
    marginRight: 10,
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%", // Make sure the row takes full width
    //alignItems: 'flex-start', // Align items to the top
     marginVertical: 5, // Optional margin for spacing between rows
  },
  tabButton: {
    alignItems: "center",
    justifyContent: "center", // Center the text in each tab
    paddingVertical: 10, // Adds more space inside the tab
    paddingHorizontal: 20, // Balanced horizontal padding
    // alignItems: "center", // Center the text inside the tab
    // paddingBottom: 10, // Add some padding at the bottom for the underline
    // display: "flex",
  },
  activeTabText: {
    color: "#000", // Text color for active tab
    fontSize: 16,
    fontWeight: "bold",
  },
  tabText: {
    color: "black",
    fontWeight: "bold",
  },
  underline: {
    marginTop: 5,
    height: 2,
    width: "100%", // Make the underline as wide as the text
    backgroundColor: "#7292CF", // Underline color
  },
});

export default Bpe;
