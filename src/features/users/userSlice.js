import { createSlice } from "@reduxjs/toolkit";

// Returns the saved login, or null if there is none or its token has expired.
const loadUser = () => {
  try {
    const saved = JSON.parse(localStorage.getItem("User"));
    const payload = saved.token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    if (JSON.parse(atob(payload)).exp * 1000 > Date.now()) {
      return saved;
    }
  } catch (error) {
    // nothing saved, or saved by an older version without a token
  }
  localStorage.removeItem("User");
  return null;
};

export const userSlice = createSlice({
  name: "Login",
  initialState: { userLogin: loadUser() },
  reducers: {
    LoginUser: (state, action) => {
      state.userLogin = action.payload;
    },
  },
});

export const { LoginUser } = userSlice.actions;

export default userSlice.reducer;
