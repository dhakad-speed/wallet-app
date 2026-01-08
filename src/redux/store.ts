import { configureStore } from "@reduxjs/toolkit";
import { commonReducer } from "./reducer";

export const store = configureStore({
  reducer: {
    common: commonReducer,
  },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
