import axios from "axios";

const API_URL = "http://127.0.0.1:5000/submit-answer";

const answerData = {
  userId: "59b99db4cfa9a34dcd7885b7",  // your user _id
  question: "What is your strength?",
  answer: "I am very patient and focused.",
  score: 8
};

async function submitAnswer() {
  try {
    const response = await axios.post(API_URL, answerData);
    console.log("Success:", response.data);
  } catch (error) {
    if (error.response) {
      console.error("Server error:", error.response.data);
    } else if (error.request) {
      console.error("No response received. Is backend running?");
    } else {
      console.error("Error:", error.message);
    }
  }
}

submitAnswer();
