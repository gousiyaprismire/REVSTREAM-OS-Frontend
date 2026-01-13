import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./../slice/authSlice";

let store = configureStore({
  reducer: {
    auth: authSlice,
  },
});

export default store;
