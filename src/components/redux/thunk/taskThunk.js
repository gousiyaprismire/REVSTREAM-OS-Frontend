import { createAsyncThunk } from "@reduxjs/toolkit";
import { addTask } from "../apiCalls/apiCalls";

export let addTaskData = createAsyncThunk("tasks/addTasks", async (value) => {
  let { data } = await addTask(value);
  return data;
});
