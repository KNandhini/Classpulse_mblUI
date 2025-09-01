import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSelector } from "react-redux";
import {
  fetchFacultysForFeedbackReq,
  fetchFeedbackDetailsReq,
  getStuFeedbackStatusReq,
  saveCurrentFeedbackReq,
  updateStudentFeedbackReq,
} from "../../../api/feedback/studentFeedbackReq";
import FeedbackCompletedView from "./components/feedbackCompletedView";
import LoadingView from "./components/loadingView";
import {
  getFacultyFeedbackQsReq,
  getFacultyListReq,
} from "./functions/feedbackList";

const scores = [
  {
    value: 100,
    icon: require("../../assets/feedbackSmiles/excellent-smile.png"),
  },
  {
    value: 80,
    icon: require("../../assets/feedbackSmiles/good-smile.png"),
  },
  {
    value: 60,
    icon: require("../../assets/feedbackSmiles/medium-smile.png"),
  },
  {
    value: 40,
    icon: require("../../assets/feedbackSmiles/poor.png"),
  },
  {
    value: 20,
    icon: require("../../assets/feedbackSmiles/very-bad.png"),
  },
];

const StudentFeedbackScreen = () => {
  const user = useSelector((state) => state.profile.profileuser.data);
  console.log(JSON.stringify(user?.id, null, 2), "user Data");

  const [currentFeedback, setCurrentFeedback] = useState(null);
  const [feedbackNotCompleted, setfeedbackNotCompleted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [facultyList, setfacultyList] = useState([]);
  const [currentFacultyIndex, setcurrentFacultyIndex] = useState(0);
  const [nextLoading, setnextLoading] = useState(false);
  const [backLoading, setbackLoading] = useState(false);
  const [submitLoading, setsubmitLoading] = useState(false);

  const allQnsAnswered = useMemo(
    () =>
      currentFeedback?.questions?.every((question) => question.score !== null),
    [currentFeedback]
  );

  const showNextBtn =
    allQnsAnswered && currentFacultyIndex < facultyList?.length - 1;
  const showSubmitBtn =
    allQnsAnswered && currentFacultyIndex === facultyList?.length - 1;

  const backFaculty = () => {
    setcurrentFacultyIndex((pre) => pre - 1);
  };

  // const onNextFaculty = async () => {
  //   setnextLoading(true);
  //   const facultyIs = facultyList[currentFacultyIndex];
  //   try {
  //     const reqBody = {
  //       ...currentFeedback,
  //       facultyId: facultyIs?.facultyId,
  //       facultyName: facultyIs?.facultyName,
  //     };
  //     const res = await saveCurrentFeedbackReq(reqBody);
  //    if(currentFacultyIndex !== facultyList?.length - 1) nextFaculty();
  //   } catch (error) {
  //     console.log(error);
  //     setnextLoading(false);
  //   }
  // };

  /*const onNextFaculty = async () => {
    setnextLoading(true);
    try {
      
      await saveCurrentFeedbackFun();
      setcurrentFacultyIndex((pre) => pre + 1);
      setfacultyList((prevFacultyList) => {
        const newFacultyList = [...prevFacultyList];
        const faculty = newFacultyList.find(
          (fac) => fac.facultyId === currentFeedback.facultyId
        );
        if (faculty) {
          faculty.isCompleted = true;
          return newFacultyList;
        }

        return prevFacultyList;
      });
    } catch (error) {
    } finally {
      setnextLoading(false);
    }
  };*/
  const onNextFaculty = async () => {
    
    setnextLoading(true);
    try {
      await saveCurrentFeedbackFun();
      setcurrentFacultyIndex((pre) => pre + 1);
      // setfacultyList((prevFacultyList) => {
      //   const newFacultyList = [...prevFacultyList];
      //   const faculty = newFacultyList.find(
      //     (fac) => fac.facultyId === currentFeedback.facultyId
      //   );
      //   if (faculty) {
      //     faculty.isCompleted = true;
      //     return newFpeacultyList;
      //   }
 
      //   return prevFacultyList;
      // });
      setfacultyList((prevFacultyList) => {
        const newFacultyList = [...prevFacultyList];
        const faculty = newFacultyList.find(
          (fac) => fac.facultyId === currentFeedback.facultyId && fac.subjectId ===currentFeedback.subjectId
        );
        if (faculty) {
          faculty.isCompleted = true;
          return newFacultyList;
        }
        return prevFacultyList;
      });
     
    } catch (error) {
    } finally {
      setnextLoading(false);
    }
  };

  const saveCurrentFeedbackFun = async () => {
   
    const facultyIs = facultyList[currentFacultyIndex];
    try {
      const reqBody = {
        ...currentFeedback,
        facultyId: facultyIs?.facultyId,
        facultyName: facultyIs?.facultyName,
      };
      await saveCurrentFeedbackReq(reqBody);
    } catch (error) {
      console.log(error);
      throw new Error(error?.errorMsg);
    }
  };

  const onSubmit = async () => {
    try {
      setsubmitLoading(true);
      await saveCurrentFeedbackFun();
      setfeedbackNotCompleted(false);
      await updateStudentFeedbackReq(user?.id);
    } catch (error) {
    } finally {
      setsubmitLoading(false);
    }
  };

  const handleScoreChange = (qId, score) => {
    setCurrentFeedback((prevFeedback) => {
      const newFeedback = { ...prevFeedback };
      const question = newFeedback.questions.find((q) => q.qnsId === qId);
      if (question) {
        question.score = score + "";
        return newFeedback;
      }

      return prevFeedback;
    });
  };

  const getFacultyFeedbackQs = async (idx) => {
  
    setLoading(true);
    try {
      const res = await fetchFeedbackDetailsReq(user?.id, facultyList[idx]);
      setCurrentFeedback(res?.data);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user?.id) {
      return;
    }
    (async () => {
      setLoading(true);
      try {
       
        const res = await getStuFeedbackStatusReq(user?.id);
        if (!!res?.data?.count) {
          setfeedbackNotCompleted(true);
          const facRes = await fetchFacultysForFeedbackReq(user?.id);
          setfacultyList(facRes?.data);
          setcurrentFacultyIndex(0);
        }
      } catch (error) {
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (currentFacultyIndex === 0 || currentFacultyIndex > 0) {
      getFacultyFeedbackQs(currentFacultyIndex);
    }
  }, [currentFacultyIndex, facultyList]);

  if (loading) return <LoadingView />;
  if (!feedbackNotCompleted) return <FeedbackCompletedView />;

  return (
    <View style={{ flex: 1, paddingVertical: 20 }}>
      <ScrollView style={styles.container}>
        <View>
          <Text style={styles.title}>
            {currentFeedback?.subjectName || "No subject name"}
          </Text>
          <Text style={styles.subtitle}>{`Faculty: ${
            facultyList[currentFacultyIndex]?.facultyName || "---"
          }`}</Text>
        </View>
        <View style={styles.feedbackContainer}>
          {currentFeedback?.questions?.map((question) => (
            <View key={question.qnsId} style={styles.questionContainer}>
              <Text style={styles.question}>{question.qnsDescription}</Text>
              <View style={styles.imageGroup}>
                {scores.map((score) => {
                  return (
                    <TouchableOpacity
                      key={score.value}
                      onPress={() =>
                        handleScoreChange(question.qnsId, score.value)
                      }
                      style={styles.imageButton}
                    >
                      <Image
                        source={score.icon}
                        style={
                          question.score == score.value
                            ? styles.selectedImage
                            : styles.image
                        }
                        resizeMode="contain"
                      />
                      {question.score == score.value && (
                        <View style={styles.indicator} />
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          ))}
        </View>
        <View style={styles.buttonContainer}>
          {currentFacultyIndex > 0 && (
            <TouchableOpacity style={styles.nextButton} onPress={backFaculty}>
              <Text style={styles.nextButtonText}>Back</Text>
              {backLoading && (
                <ActivityIndicator color={"white"} size={"small"} />
              )}
            </TouchableOpacity>
          )}
          <View style={{ width: 2 }} />
          {!!showNextBtn && (
            <TouchableOpacity
              style={styles.nextButton}
              onPress={() => onNextFaculty()}
            >
              <Text style={styles.nextButtonText}>Next</Text>
              {nextLoading && (
                <ActivityIndicator color={"white"} size={"small"} />
              )}
            </TouchableOpacity>
          )}
          {!!showSubmitBtn && (
            <TouchableOpacity style={styles.nextButton} onPress={onSubmit}>
              <Text style={styles.nextButtonText}>Submit</Text>
              {submitLoading && (
                <ActivityIndicator color={"white"} size={"small"} />
              )}
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f9f9f9",
    marginTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
  },
  feedbackContainer: {
    marginVertical: 20,
  },
  questionContainer: {
    marginBottom: 15,
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  question: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 10,
  },
  imageGroup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  imageButton: {
    marginTop: 5,
    paddingBottom: 5,
  },
  image: {
    width: 50,
    height: 50,
    opacity: 0.4,
  },
  selectedImage: {
    width: 50,
    height: 50,
    opacity: 1,
    borderBottomWidth: 2,
    borderBottomColor: "#007BFF",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  nextButton: {
    backgroundColor: "#007BFF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  nextButtonText: { color: "white", fontWeight: "bold", marginRight: 5 },
  submitButtonText: { color: "white", fontWeight: "bold", marginRight: 5 },
  indicator: {
    position: "absolute",
    bottom: 0,
    width: "75%",
    height: 2,
    backgroundColor: "green",
    alignSelf: "center",
  },
});

export default StudentFeedbackScreen;
