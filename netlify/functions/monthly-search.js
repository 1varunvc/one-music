// YouTube may switch off a key that is unused for 90 days. One search a month keeps it in use when nobody visits.
import youtubeService from "../../services/youtubeService.js";

export default async () => {
  try {
    const videos = await youtubeService.ytAxiosGetFunc("Look Up At The Stars", 4);
    console.log("The monthly search found " + videos.length + " videos.");
  } catch (error) {
    // The error object also holds the API key, so only its status is logged.
    console.error("The monthly search failed: " + (error.response ? error.response.status : error.message));
  }
};

export const config = {
  schedule: "@monthly"
};
