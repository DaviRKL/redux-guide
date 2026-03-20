import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    id: null,
    email: null,
    name: null,
  },
  reducers: {
    logInUser: (state, action) => {
      state.name = action.payload.name;
      state.email = action.payload.email;
    },
    logOutUser: (state) => {
      state.name = null;
      state.email = null;
    }
  },
});

export const { logInUser, logOutUser } = userSlice.actions;
export default userSlice.reducer;