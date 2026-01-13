const { default: axios, post } = require("axios");

let baseUrl = "http://localhost:3000";

export let addUser = (data) => axios.post(baseUrl, data);
export let sendEmail = (data) => axios.post(baseUrl, data);
export let login = (data) => axios.post(baseUrl, data);
