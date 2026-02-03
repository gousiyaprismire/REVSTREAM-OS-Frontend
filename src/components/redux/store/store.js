import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./../slice/authSlice";
import taskSlice from "./../slice/taskSlice";
import walletSlice from "../slice/walletSlice";

let store = configureStore({
  reducer: {
    auth: authSlice,
    taskSlice: taskSlice,
    wallet: walletSlice,
  },
});

export default store;
