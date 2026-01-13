import { createUser, loginData, sendEmailData } from "../thunk/authThunk";
import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "authSlice",
  initialState: {
    userData: [],
    sentEmail: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createUser.fulfilled, (state, action) => {
        // state.userData.push(action.payload);
        console.log(action);
      })
      .addCase(sendEmailData.fulfilled, (state, action) => {
        // state.sentEmail = true;
        console.log(action);
      })
      .addCase(loginData.fulfilled, (state, action) => {
        console.log(action);
      });
  },
});

export default authSlice.reducer;
