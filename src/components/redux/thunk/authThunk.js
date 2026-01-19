import { createAsyncThunk } from "@reduxjs/toolkit";
import { addUser, login, sendEmail } from "../apiCalls/apiCalls";

export let createUser = createAsyncThunk("user/addUser", async (value) => {
  let { data } = await addUser(value);
  return data;
});

export let sendEmailData = createAsyncThunk("user/sendEmail", async (value) => {
  let { data } = await sendEmail(value);
  return data;
});

export let loginData = createAsyncThunk("user/login", async (value) => {
  let { data } = await login(value);
  return data;
});


// import { createAsyncThunk } from "@reduxjs/toolkit";
// import { addUser, login, sendEmail } from "../apiCalls/apiCalls";

// export let createUser = createAsyncThunk(
//   "user/addUser",
//   async (value, { rejectWithValue }) => {
//     try {
//       let { data } = await addUser(value);
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data || "Registration failed");
//     }
//   }
// );

// export let sendEmailData = createAsyncThunk(
//   "user/sendEmail",
//   async (value, { rejectWithValue }) => {
//     try {
//       let { data } = await sendEmail(value);
//       return data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data || "Email sending failed");
//     }
//   }
// );

// export let loginData = createAsyncThunk(
//   "user/login",
//   async (value, { rejectWithValue }) => {
//     try {
//       let { data } = await login(value);
//       return data; // example: "Login successful"
//     } catch (err) {
//       return rejectWithValue(err.response?.data || "Invalid credentials");
//     }
//   }
// );
