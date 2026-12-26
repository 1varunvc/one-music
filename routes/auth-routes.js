const router = require("express").Router();
const passport = require("passport");

// Authenticating Logout
router.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.redirect("/");
  });
});

// Authorize with Spotify
router.get("/spotify", passport.authenticate("spotify", {
  scope: ["user-read-email"]
}));

// Callback URI for Spotify to redirect to
router.get("/spotify/redirect", passport.authenticate("spotify"), (req, res) => {
  res.redirect("/");
})

module.exports = router;
