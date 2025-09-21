import { configureStore } from "@reduxjs/toolkit";
import apisliceReducer from './ApiSlice';

const apiStore = configureStore({
  reducer: {
    apiSlice: apisliceReducer
  }
});

export default apiStore;
