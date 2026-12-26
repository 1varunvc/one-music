// The search page has a function of its own, since a rate limit counts every request to the paths it covers.
// On "/*" it would count each image and stylesheet too, and block a visitor after a few pages.
export { default } from "./app.js";

export const config = {
  path: ["/search", "/search/"],
  // This slows down a visitor who sends many searches at once. YouTube allows 100 a day for everyone together.
  rateLimit: {
    windowLimit: 20,
    windowSize: 60,
    aggregateBy: ["ip", "domain"]
  }
};
