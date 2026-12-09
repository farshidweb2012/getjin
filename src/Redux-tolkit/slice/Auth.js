import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  isloggedU: false,
};
const AuthSlice = createSlice({
  name: "Auth",
  initialState,
  reducers: {
    Log: (state) => {
      state.isloggedU = true;
    },
  },
});
export const {Log}=AuthSlice.actions
export default AuthSlice.reducer