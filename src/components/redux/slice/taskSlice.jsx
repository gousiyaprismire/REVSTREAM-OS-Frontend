// import { createSlice } from "@reduxjs/toolkit";
// import { addTaskData, taskData } from "../thunk/taskThunk";

// let taskSlice = createSlice({
//   name: "taskSlice",
//   initialState: { tasks: [] },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(addTaskData.fulfilled, (state, action) => {
//         console.log(action);
//         state.tasks.push(action.payload);
//       })
//       .addCase(taskData.fulfilled, (state, action) => {
//         state.tasks = action.payload;
//       });
//   },
// });

// export default taskSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";
import { addTaskData, taskData } from "../thunk/taskThunk";

const initialState = {
  tasks: [],
  loading: false,
  error: null,
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    clearTaskError: (state) => {
      state.error = null;
    },
    resetTasks: (state) => {
      state.tasks = [];
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      /* ADD TASK */
      .addCase(addTaskData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addTaskData.fulfilled, (state, action) => {
        state.loading = false;
        console.log(action);
        state.tasks.push(action.payload);
      })
      .addCase(addTaskData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      /* GET TASKS */
      .addCase(taskData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(taskData.fulfilled, (state, action) => {
        console.log(action);
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(taskData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearTaskError, resetTasks } = taskSlice.actions;
export default taskSlice.reducer;
