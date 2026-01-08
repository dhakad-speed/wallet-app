import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const intiialValues = {
  loginDetails: {
    email: "",
  },
};

const common = createSlice({
  name: "common",
  initialState: intiialValues,
  reducers: {
    setLoginData: (state, action: PayloadAction<{ email: string }>) => {
      state.loginDetails.email = action.payload.email;
    },
  },
});
export const commonReducer = common.reducer;
export const { setLoginData } = common.actions;
