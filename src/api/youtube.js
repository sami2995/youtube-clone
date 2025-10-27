import axios from "axios";

const KEY = process.env.REACT_APP_YOUTUBE_API_KEY;

if (!KEY) {
  console.warn("REACT_APP_YOUTUBE_API_KEY is not set. Add it to .env and restart the dev server.");
}

export default axios.create({
  baseURL: "https://www.googleapis.com/youtube/v3",
  params: {
    part: "snippet",
    maxResults: 5,
    key: KEY,
  },
});