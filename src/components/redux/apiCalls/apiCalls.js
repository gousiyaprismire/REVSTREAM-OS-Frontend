import axios from "axios";

let baseUrl = "http://localhost:8080";
let token = localStorage.getItem("token");

export let addUser = (data) => axios.post(`${baseUrl}/api/registration`, data);
export let sendEmail = (data) => axios.post(`${baseUrl}/api/email`, data);
export let login = (data) => axios.post(`${baseUrl}/api/auth/login`, data);
export let addTask = (data) => axios.post(`${baseUrl}/api/tasks`, data,{
    headers: {
      Authorization: `Bearer ${token}`,
    }});
export let getTask = () => axios.get(`${baseUrl}/api/tasks`, {
    headers: {
      Authorization: `Bearer ${token}`,
    }});
