// The values come from environment variables, so this file is safe to commit. Never paste a real key here.
// Copy '.env.example' to '.env' to set them locally.
module.exports = {
  google: {
    apiKey: process.env.YOUTUBE_API_KEY
  },
  spotify: {
    clientID: process.env.SPOTIFY_CLIENT_ID,
    clientSecret: process.env.SPOTIFY_CLIENT_SECRET
  },
  mongoDb: {
    dbURI: process.env.MONGODB_URI
  },
  session: {
    cookieKey: process.env.COOKIE_KEY
  }
}
