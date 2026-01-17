import { createSlice } from "@reduxjs/toolkit";
import { addTaskData } from "../thunk/taskThunk";

let taskSlice = createSlice({
  name: "taskSlice",
  initialState: { tasks: [] },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(addTaskData.fulfilled, (state, action) => {
      console.log(action);
    });
  },
});

export default taskSlice.reducer;
