import { configureStore } from "@reduxjs/toolkit";
import userDetails from "../slice";

export const store = configureStore({
  reducer: {
    // Add your reducers here
    userInfo: userDetails
  },
});