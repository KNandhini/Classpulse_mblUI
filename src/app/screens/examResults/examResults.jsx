import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator, Dimensions, FlatList, ScrollView,
  StatusBar, StyleSheet, Text, TouchableOpacity, View
} from "react-native";
//import Icon from "react-native-vector-icons/Ionicons";
import { Ionicons } from '@expo/vector-icons';
import { ExamResultsReq } from "../../../api/examresults/examresults";

const { width } = Dimensions.get("window");

const Carousel = () => {
  const navigation = useNavigation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentTestType, setCurrentTestType] = useState("coaching test");
  const flatListRef = useRef(null);
  const [results, setResults] = useState({});
  const [loginErrMsg, setLoginErrMsg] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const data = [
    {
      id: 1,
      title: "Coaching Test",
      subtitle: "Results for the coaching test",
      testType: "coaching test",
    },
    {
      id: 2,
      title: "Weekly Test",
      subtitle: "Results for the weekly test",
      testType: "weekly test",
    },
    
    // Add more slides as needed
  ];

  useEffect(() => {
    fetchExamResults();
  }, []);

  const fetchExamResults = async () => {
   
    setLoginErrMsg("");
    setLoginLoading(true);
    try {
      const res = await ExamResultsReq();
      const { data } = res; // Assuming response contains the data in 'data' field
      const groupedResults = groupResultsByTestType(data);
      setResults(groupedResults);

      if(res.data.length <= 0)
      {
        setLoginErrMsg("No exam results found");
      }
      /*const initialTestType = groupedResults["coaching test"]
        ? "coaching test"
        
        : Object.keys(groupedResults)[0]; // Set the first available test type if "Coaching Test" is not available

      setCurrentTestType(initialTestType);
      //setCurrentIndex(data.findIndex((item) => item.testType === initialTestType));
      console.log(currentTestType, "currentTestType");*/
      /*let initialTestType = null;
        
        if (groupedResults["coaching test"]) {
            initialTestType == "coaching test";
        } else if (groupedResults["weekend test"]) {
            initialTestType =="weekend test";
        }

        if (initialTestType) {
            setCurrentTestType(initialTestType);
            console.log(initialTestType, "initialTestType");
        } else {
            console.log("No matching test type found.");
        }*/
    } catch (error) {
      setLoginErrMsg(error.message);
    } finally {
      setLoginLoading(false);
    }
  };

  const groupResultsByTestType = (data) => {
    const grouped = {};

    data.forEach((result) => {
      const { testType } = result;

      if (!grouped[testType]) {
        grouped[testType] = [];
      }

      grouped[testType].push(result);
    });

    return grouped;
  };

  const parseExamData = (dataString) => {
  
    if (!dataString || typeof dataString !== "string") {
      return [];
    }

    let examBlocks = dataString.split(",").map(block => block.trim());;
    const validBlocks = examBlocks.filter(block => block !== "");
    
    return validBlocks
      .map((block) => {       

        let splitData = block.split("||").map((str) => str.trim());
     
        if (splitData.length < 2) {
          
        
          return null;
        }

        let subjectAndMarks = splitData[0];
        let datePart = splitData[1];

        let [subject, marks] = subjectAndMarks
          .split("-")
          .map((str) => str.trim());
        let  date = datePart.split("Date :")[1]?.trim();

        let outOfMarks;
        if (currentTestType === "coaching test") {
          outOfMarks = 100;
        } else if (currentTestType === "weekly test") {
          outOfMarks = 50;
        }

        if (subject && marks && date) {
        
          return { subject, marks, date,outOfMarks };
        } else {
          return null;
        }
      })
      .filter((item) => {
       
      /*  if (item !== null) {
          // Log the filtered item
          console.log("Filtered Item:", item);
        }*/
        return item !== null;
      });
  };

  const handleNext = () => {
   
    const nextIndex = (currentIndex + 1) % data.length;
    setCurrentIndex(nextIndex);
    setCurrentTestType(data[nextIndex].testType); // Update the current test type
  };

  const handlePrevious = () => {
    const prevIndex = currentIndex === 0 ? data.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    setCurrentTestType(data[prevIndex].testType); // Update the current test type
  };

  const currentData = results[currentTestType] || [];
  const filterData = currentData.filter(item => item.testType.toLowerCase() === currentTestType.toLowerCase()) || []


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
            <View>
              <View style={styles.carouselcontainer}>
                <FlatList
                  data={[data[currentIndex]]}
                  ref={flatListRef}
                  horizontal
                  pagingEnabled
                  scrollEventThrottle={16}
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(item) => String(item.id)}
                  renderItem={({ item }) => (
                    <View style={styles.slide}>
                      <Text style={styles.title}>{item.title}</Text>
                     {/* <Text style={styles.subtitle}>{item.subtitle}</Text>*/}
                    </View>
                  )}
                  extraData={currentIndex}
                />
                <TouchableOpacity
                  style={styles.arrowLeft}
                  onPress={handlePrevious}
                >
                  <Ionicons name="chevron-back" size={30} color="#000" />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.arrowRight}
                  onPress={handleNext}
                >
                  <Ionicons name="chevron-forward" size={30} color="#000" />
                </TouchableOpacity>
              </View>
              <View style={styles.pagination}>
                {data.map((_, index) => (
                  <View
                    key={index}
                    style={[
                      styles.dot,
                      {
                        backgroundColor:
                          index === currentIndex ? "#7292CF" : "#d3d3d3",
                      },
                    ]}
                  />
                ))}
              </View>
              <View style={styles.content}>
              <View style={styles.contentcard}>
                  {currentData.length === 0 ? (
                    <Text style={styles.errorText}>
                      No {currentTestType} results found
                    </Text>
                  ) : (
                    <View>
                      <View style={styles.row}>
                        <Text style={styles.cellLabel}>Subject</Text>
                        <Text style={styles.cellLabel}>Marks</Text>
                        <Text style={styles.cellLabel}>Date</Text>
                      </View>
                      {currentData.map((result, index) => {
                        const parsedData = parseExamData(result.data || "");
                        return parsedData.map((item, subIndex) => (
                          <View key={`${index}-${subIndex}`} style={styles.row}>
                            <Text style={styles.cell}>{item.subject}</Text>
                            <Text style={styles.cell}>
                              {item.marks}/{item.outOfMarks}
                            </Text>
                            <Text style={styles.cell}>{item.date}</Text>
                          </View>
                        ));
                      })}
                    </View>
                  )}
                </View>
                {loginErrMsg ? (
                  <Text style={styles.errorText}>{loginErrMsg}</Text>
                ) : null}
              </View>
            </View>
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
  container: {
    flexGrow: 1,
  },
  carouselcontainer: {
    padding: 5,
    margin: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  slide: {
    width: width,
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    alignItems:"center",
    marginVertical: 10,
    marginTop:-2,
    marginLeft:-40
  },
  /*subtitle: {
    fontSize: 16,
    marginVertical: 10,
  },*/

  pagination: {
    flexDirection: "row",
    //position: "absolute",
    //bottom: 20,
    alignSelf: "center",
  },
  dot: {
    height: 8,
    width: 8,
    borderRadius: 4,
    margin: 5,
    marginTop:20
  },
  arrowLeft: {
    position: "absolute",
    left: 20,
    top: "50%",
    transform: [{ translateY: -20 }],
  },
  arrowRight: {
    position: "absolute",
    right: 20,
    top: "50%",
    transform: [{ translateY: -20 }],
  },
 /* arrowText: {
    fontSize: 30,
    color: "#000",
  },*/
  content: {
    marginTop:10,
    flex: 1,
    alignItems: "center",
    padding: 5,
    margin: 10,
    
  },
  /* title: {
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 10,
    textAlign: "center",
    color: "black",
  },
  name: {
    fontSize: 22,
    marginBottom: 20,
    textAlign: "center",
    color: "black",
  },*/
  contentcard: {
    width: "100%",
    padding: 20,
    backgroundColor: "white",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    marginBottom: 20,
    marginTop:20,
   
  },
  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#ddd",
    paddingVertical: 10,
  },
  cell: {
    flex: 1,
    padding: 5,
    textAlign: "center",
  },
 /* highlight: {
    backgroundColor: "#d0f0c0",
    borderRadius: 5,
    marginHorizontal: 3,
  },
  totalhighlight: {
    backgroundColor: "#E6EFFF",
    borderRadius: 5,
    marginHorizontal: 3,
  },
  button: {
    paddingVertical: 15,
    width: "80%",
    backgroundColor: "#7292CF",
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    marginRight: 10,
  },*/
  cellLabel: {
    flex: 1,
    padding: 5,
    textAlign: "center",
    fontWeight: "bold",
    color: "#000", // Customize the label color
  },
  errorText: {
    color: "black",
    marginBottom: 20,
    textAlign:"center",
    fontSize:18
  },
});

export default Carousel;
