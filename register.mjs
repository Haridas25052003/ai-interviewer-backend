import axios from "axios";  // ES Module import

// 1️⃣ Backend URL — this is where your script sends the request
const API_URL = "http://127.0.0.1:5000/register";  // use 127.0.0.1 instead of localhost

// 2️⃣ User data to register
const newUser = {
  fullName: "Haridas",
  email: "haridas@example.com",
  password: "123456"
};

// 3️⃣ Async function to register user
async function registerUser() {
  try {
    const response = await axios.post(API_URL, newUser);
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

// 4️⃣ Run the function
registerUser();
