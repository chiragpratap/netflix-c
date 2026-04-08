import axios from "axios";

const API = axios.create({
  baseURL: "https://api.imdbapi.dev",
});

// Fetch titles (main API)
export const fetchTitles = (pageToken = "") => {
  return API.get(`/titles${pageToken ? `?pageToken=${pageToken}` : ""}`);
};