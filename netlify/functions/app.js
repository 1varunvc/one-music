// Netlify serves the files in "public" itself and sends every other request to the Express app through this function.
// The extension has to stay ".js". Netlify leaves Express and the other packages out of an ".mjs" function.
import { withLambda } from "@netlify/aws-lambda-compat";
import serverless from "serverless-http";
import app from "../../app.js";

export default withLambda(serverless(app));

export const config = {
  path: "/*",
  excludedPath: ["/search", "/search/"],
  preferStatic: true
};
