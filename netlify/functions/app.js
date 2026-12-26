// Netlify serves the files in "public" itself and sends every other request to the Express app through this function.
// The extension has to stay ".js". Netlify leaves Express and the other packages out of an ".mjs" function.
import { withLambda } from "@netlify/aws-lambda-compat";
import serverless from "serverless-http";
import app from "../../app.js";

// Netlify asks with this header whether its old copy of a page is still correct. Express would answer 304 (not modified),
// which withLambda cannot send, so the full page is always sent.
const prepareRequest = (req) => {
  delete req.headers["if-none-match"];
};

export default withLambda(serverless(app, { request: prepareRequest }));

export const config = {
  path: "/*",
  excludedPath: ["/search", "/search/"],
  preferStatic: true
};
