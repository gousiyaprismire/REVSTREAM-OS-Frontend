import { createAsyncThunk } from "@reduxjs/toolkit";
import { addTask, getTask } from "../apiCalls/apiCalls";

export let addTaskData = createAsyncThunk("tasks/addTasks", async (value) => {
  let { data } = await addTask(value);
  return data;
});
export let taskData = createAsyncThunk("tasks/getTask", async (value) => {
  let { data } = await getTask(value);
  return data;
});
