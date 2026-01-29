// import { createUser, loginData, sendEmailData } from "../thunk/authThunk";
// import { createSlice } from "@reduxjs/toolkit";

// const authSlice = createSlice({
//   name: "authSlice",
//   initialState: {
//     userData: [],
//     sentEmail: false,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(createUser.fulfilled, (state, action) => {
//         // state.userData.push(action.payload);
//         console.log(action);
//       })
//       .addCase(sendEmailData.fulfilled, (state, action) => {
//         // state.sentEmail = true;
//         console.log(action);
//       })
//       .addCase(loginData.fulfilled, (state, action) => {
//         console.log(action);
//       });
//   },
// });

// export default authSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";
import { createUser, loginData, sendEmailData } from "../thunk/authThunk";

const initialState = {
  user: null,
  token: localStorage.getItem("token") || null,
  sentEmail: false,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.sentEmail = false;
      state.error = null;
      localStorage.removeItem("token");
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      /* CREATE USER */
      .addCase(createUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        console.log(action);
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(createUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      /* SEND EMAIL */
      .addCase(sendEmailData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendEmailData.fulfilled, (state) => {
        state.loading = false;
        state.sentEmail = true;
      })
      .addCase(sendEmailData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      /* LOGIN */
      .addCase(loginData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginData.fulfilled, (state, action) => {
        state.loading = false;
        console.log(action.payload.message);
        state.user = action.payload.user;
        state.token = action.payload.message;
        localStorage.setItem("token", action.payload.message);
      })
      .addCase(loginData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
