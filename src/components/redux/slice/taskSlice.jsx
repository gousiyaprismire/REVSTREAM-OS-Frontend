import { createSlice } from "@reduxjs/toolkit";
import { addTaskData, taskData } from "../thunk/taskThunk";

let taskSlice = createSlice({
  name: "taskSlice",
  initialState: { tasks: [] },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addTaskData.fulfilled, (state, action) => {
        console.log(action);
        state.tasks.push(action.payload);
      })
      .addCase(taskData.fulfilled, (state, action) => {
        state.tasks = action.payload;
      });
  },
});

export default taskSlice.reducer;
