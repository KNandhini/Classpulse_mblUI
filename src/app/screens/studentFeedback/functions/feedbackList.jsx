export const getStudentfeedbackListReq = async (id = 0) => {
  try {
    //    https://tptams.in/api/checkFeedbackSubmitted?studentId=1322

    const _data = {
      count: id,
    };

    return { error: false, data: _data, message: "", errorMsg: "" };
  } catch (err) {
    let error;
    if (err.response) error = err.response.data.message || "Response error";
    else if (err.request) error = "Request error";
    else error = "Something went wrong please try again later";
    throw { error: true, data: "", message: "", errorMsg: error };
  }
};

export const getFacultyListReq = async () => {
  try {
    //    https://tptams.in/api/checkFeedbackSubmitted?studentId=1322

    const _data = facultyList;

    return { error: false, data: _data, message: "", errorMsg: "" };
  } catch (err) {
    let error;
    if (err.response) error = err.response.data.message || "Response error";
    else if (err.request) error = "Request error";
    else error = "Something went wrong please try again later";
    throw { error: true, data: "", message: "", errorMsg: error };
  }
};

export const getFacultyFeedbackQsReq = async (data) => {
  try {
    //    https://tptams.in/api/checkFeedbackSubmitted?studentId=1322

    const _data = {
      id: 0,
      studentId: 256,
      rollNo: "A2105045",
      studentName: "SANTOSH   R",
      subjectCode: "21O-5204",
      subjectName: "Yarn Manufacture II",
      facultyId: data?.facultyId,
      facultyReg: null,
      facultyName: data?.facultyName || "NA",
      subjectId: 309,
      departmentId: 8,
      departmentName: "Textile Technology (A)",
      isSubmitted: false,
      isCompleted: data?.isCompleted,
      sem: "Even",
      year: "2",
      feedbackData: null,
      section: "A",
      feedbackReviewScore: null,
      studentNote: null,
      questions: [
        {
          qnsId: 3,
          qnsDescription: "Punctuality to the class",
          qnsCode: "Qns1",
          score: null,
        },
        {
          qnsId: 4,
          qnsDescription: "Preparation and subject knowledge",
          qnsCode: "Qns2",
          score: null,
        },
      ],
    };

    return { error: false, data: _data, message: "", errorMsg: "" };
  } catch (err) {
    let error;
    if (err.response) error = err.response.data.message || "Response error";
    else if (err.request) error = "Request error";
    else error = "Something went wrong please try again later";
    throw { error: true, data: "", message: "", errorMsg: error };
  }
};

const facultyList = [
  {
    subjectId: 309,
    facultyId: 24,
    facultyName: "C  Jayanthi",
    isCompleted: false,
  },
  {
    subjectId: 310,
    facultyId: 107,
    facultyName: "Vijayalakshmi   E",
    isCompleted: false,
  },
  {
    subjectId: 311,
    facultyId: 37,
    facultyName: "R  Ayanar",
    isCompleted: false,
  },
];
