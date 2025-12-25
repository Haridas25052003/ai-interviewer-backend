import axios from "axios";

// Backend endpoint
const API_URL = "http://127.0.0.1:5000/submit-answer";

// User ID (your MongoDB _id)
const userId = "59b99db4cfa9a34dcd7885b7";

// Sample interview questions and answers
const answers = [
  {
    question: "What is your greatest strength?",
    answer: "I am very patient and focused.",
    score: 8
  },
  {
    question: "What is your greatest weakness?",
    answer: "I sometimes focus too much on details.",
    score: 7
  },
  {
    question: "Why do you want this job?",
    answer: "I want to grow my skills and contribute to the team.",
    score: 9
  },
  {
    question: "Where do you see yourself in 5 years?",
    answer: "I see myself leading a project successfully.",
    score: 8
  },
  {
    question: "How do you handle stress?",
    answer: "I stay organized and prioritize tasks effectively.",
    score: 8
  }
];

// Function to submit answers one by one
async function submitAnswers() {
  for (let i = 0; i < answers.length; i++) {
    try {
      const response = await axios.post(API_URL, {
        userId,
        question: answers[i].question,
        answer: answers[i].answer,
        score: answers[i].score
      });
      console.log(`Answer ${i + 1} submitted:`, response.data);
    } catch (error) {
      if (error.response) {
        console.error(`Server error for answer ${i + 1}:`, error.response.data);
      } else if (error.request) {
        console.error(`No response received for answer ${i + 1}. Is backend running?`);
      } else {
        console.error(`Error for answer ${i + 1}:`, error.message);
      }
    }
  }
}

submitAnswers();
