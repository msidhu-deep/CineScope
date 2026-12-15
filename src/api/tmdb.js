// tmdb.js - talks to the TMDB website using Axios
import axios from "axios";

const API_KEY = process.env.EXPO_PUBLIC_TMDB_API_KEY;
const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});

// Start of every poster picture link
export const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

// Gets data from TMDB. Example: getFromTmdb('/movie/popular')
export async function getFromTmdb(endpoint, params = {}) {
  const response = await api.get(endpoint, {
    params: { api_key: API_KEY, ...params },
  });
  return response.data;
}
