// It is a nodejs, expressjs project.
const express = require("express");

// 'body-parser' is used to access tags from the html file. We'll be using it to access queryValue.
const bodyParser = require("body-parser");

// To link the keys.
const keys = require("./config/keys");

// Import YouTube and Spotify service functions
const {fetchYouTubeResults} = require("./services/youtubeService");
const {fetchSpotifyResults} = require("./services/spotifyService");

// This app constant is created to be able to access the menthods available in 'express' package.
const app = express();

// 'urlencoded' helps access html data. Other data formats could JSON etc.
// body-parser required as to exclusively define "extended: true" although this is no use to us.
app.use(bodyParser.urlencoded({
  extended: true
}));

// This sets a static directory to look for source files like css, js, img. These file links are mentioned in html or ejs files.
// A folder named 'public' has to be in the same directory as "app.js". The source files are stored here.
app.use(express.static("public"));

// ejs view engine has been used to use app.js variables into the output ejs file.
app.set('view engine', 'ejs');
app.engine("ejs", require("ejs").renderFile);

// Spotify needs a login, and the login needs a database. Without all of these keys, One Music searches YouTube only.
const isSpotifyEnabled = Boolean(keys.spotify.clientID && keys.spotify.clientSecret && keys.mongoDb.dbURI && keys.session.cookieKey);
app.locals.isSpotifyEnabled = isSpotifyEnabled;

if (isSpotifyEnabled) {
  const cookieSession = require("cookie-session");

  // It is used for OAuth.
  const passport = require("passport");

  // mongoDb compatible library: mongoose.
  const mongoose = require("mongoose");

  // The following makes auth-routes understand the strategy named, "spotify".
  require("./config/passport-setup");

  // Set-up Cookies
  app.use(cookieSession({
    maxAge: 60 * 60 * 1000, // 1 hour
    keys: [keys.session.cookieKey]
  }))

  // passport calls these two functions on every login and logout, and cookie-session does not have them.
  app.use(function(req, res, next) {
    if (req.session) {
      req.session.regenerate = (done) => done();
      req.session.save = (done) => done();
    }
    next();
  });

  // Initialize passport for cookieSession
  app.use(passport.initialize());
  app.use(passport.session());

  // Set-up Routes
  app.use("/auth", require("./routes/auth-routes"));

  // Connecting to monogoDb Atlas
  mongoose.connect(keys.mongoDb.dbURI).then(() => {
    console.log("Connected to mongoDb Atlas.")
  }).catch((error) => {
    console.error("Could not connect to mongoDb Atlas: " + error.message);
  });
}

// The page to load when the browser (client) makes request to GET something from the server on "/", i.e., from the homepage.
// This GET request is made as soon as the homepage url is entered in the address bar od browser, automatically.
app.get("/", function(req, res) {
  res.render("index", {
    user: req.user
  });
});

// The data that server should GET when the GET request is sent by the client, upon entering the search queryValue, in the search bar (form).
app.get("/search", async function(req, res) {

  // Accessing the queryValue user submitted in index.html.
  const query = req.query.queryValue;
  let results = await fetchYouTubeResults(query);

  let i = 0;

  if (req.user) {
    // User is logged in, fetch Spotify results
    let spotifyResults = await fetchSpotifyResults(query, req.user.accessToken);
    Object.assign(results, spotifyResults);
  }

  res.render("results", {
    query: query,
    user: req.user,

    // If there is no key named 'id' in ytQueryAppJs, set its values as { id: [], thumb: [], title: [], channel: [] }.
    ytQueryEjs: (results.ytQueryAppJs && 'id' in results.ytQueryAppJs) ? results.ytQueryAppJs : { id: [], thumb: [], title: [], channel: [] },
    ytCoverUniqueEjs: (results.ytCoverUniqueAppJs && 'id' in results.ytCoverUniqueAppJs) ? results.ytCoverUniqueAppJs : { id: [], thumb: [], title: [], channel: [] },
    ytLiveUniqueEjs: (results.ytLiveUniqueAppJs && 'id' in results.ytLiveUniqueAppJs) ? results.ytLiveUniqueAppJs : { id: [], thumb: [], title: [], channel: [] },

    spotifyTrackId: results.spotifyTrackId,
    spotifyTrackThumb: results.spotifyTrackThumb,
    spotifyTrackTitle: results.spotifyTrackTitle,
    spotifyTrackArtist: results.spotifyTrackArtist,

    spotifyUniqueTrackArtistId: results.spotifyUniqueTrackArtistId,
    spotifyUniqueTrackArtistThumb: results.spotifyUniqueTrackArtistThumb,
    spotifyUniqueTrackArtistName: results.spotifyUniqueTrackArtistName,

    spotifyUniqueQueryArtistId: results.spotifyUniqueQueryArtistId,
    spotifyUniqueQueryArtistThumb: results.spotifyUniqueQueryArtistThumb,
    spotifyUniqueQueryArtistName: results.spotifyUniqueQueryArtistName,

    spotifyAlbumId: results.spotifyAlbumId,
    spotifyAlbumThumb: results.spotifyAlbumThumb,
    spotifyAlbumName: results.spotifyAlbumName,

    spotifyUniqueAlbumId: results.spotifyUniqueAlbumId,
    spotifyUniqueAlbumThumb: results.spotifyUniqueAlbumThumb,
    spotifyUniqueAlbumName: results.spotifyUniqueAlbumName,
    spotifyUniqueAlbumArtist: results.spotifyUniqueAlbumArtist
  })
});

// Netlify imports the app and runs it as a function. The server starts only when this file is run directly.
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, function() {
    console.log("Server is running on port " + port + ".")
  })
}

module.exports = app;
