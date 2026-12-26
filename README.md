<div align="center">

<a href="https://one-music-varun.netlify.app"><img src="public/img/logo/one_music-short-2.3.3-long-2.0-loop_count-1.gif" alt="One Music" width="420"></a>

# One Music

**One-stop music search and play, built by hand in 2021.**

[Open the App](https://one-music-varun.netlify.app) | [The Story](#the-story) | [Screenshots](#screenshots-from-2021) | [Setup](#setup) | [Snyder, the Rewrite](https://github.com/1varunvc/snyder)

<img src="Documentation/samples/Desktop/Screenshot%202021-07-15%20at%2002-27-56%20One%20Music.png" alt="One Music in 2021, with Spotify results under Listen and Albums, and YouTube results under Watch, Live, and Cover" width="720">

</div>

## The Story

One Music is what actually got me interested in programming.

It took a month of 12 hours a day, 7 days a week, to write the backend. I couldn't sleep at night, thinking of links and solutions. Then I slowed down and spent the second month building the frontend at a healthier pace. By the end of it, I could replicate the structure and styling of a simpler UI in a few hours.

I went head first into the project without any formal training, which I still think is the right way. Stack Overflow was my only guide. I would draft a question, wait for a response, and reply immediately so that the person answering did not become inactive.

I was meant to present One Music as my major project at the end of those two months. It did not even impress the external examiner enough for a 10 out of 10. I was also building it for my resume, to help with placements, and it did. For about a month and a half I was sitting in up to three interviews or exams a day. Then one interviewer took a real interest in this project, and that is how I was hired at 3Pillar.

I had a lot of "aha" moments and genuinely loved working on it. I saw it go from "a house in construction with just bricks" to "a house that looks good and is functional". Coding felt like art, where code was my paintbrush and a browser's webpage was my canvas.

The backend's design made it hard to add anything new, so I later started again with [Snyder](https://github.com/1varunvc/snyder).

## Features

- One search fills three sections: "Watch" for the top results, "Covers", and "Live" for performances.
- Everything plays on the same page, in the "Now Playing" player.
- The layout is built with CSS Grid, starting from phones and growing to tablets and desktops.
- With Spotify switched on, a logged in user also gets "Listen", "Artists", and "Albums".

## How a Search Works

Each query becomes three YouTube searches: the query itself, the query with "cover", and the query with "live". A video that already appears in an earlier section is removed from the later ones, so nothing is listed twice.

A query that already says "cover" or "live" is handled differently. It is fetched once with 8 results. The first 4 are the top results, and the others fill the section that the query asked for.

The search is in [`services/youtubeService.js`](services/youtubeService.js), and the Spotify half is in [`services/spotifyService.js`](services/spotifyService.js).

## Spotify

The original idea was one search that asks Spotify and YouTube together. A Spotify login brought in songs, artists, and albums, and they played beside the YouTube videos.

The live site searches YouTube only. Spotify now limits a hobby app to five listeners, each added by name, and the owner of the app needs Spotify Premium. The code is still here, and [Setup](#setup) explains how to switch it on.

## Screenshots from 2021

These are the screenshots from the [v2.0.0 release](https://github.com/1varunvc/one-music/releases/tag/v2.0.0), with Spotify and YouTube working together.

### Desktop

<p align="center">
  <img src="Documentation/samples/Desktop/Screenshot%202021-07-15%20at%2002-14-12%20One%20Music.png" alt="Desktop: home page with the Spotify login" width="32%" align="top">
  <img src="Documentation/samples/Desktop/Screenshot%202021-07-15%20at%2002-15-16%20One%20Music.png" alt="Desktop: home page after logging in" width="32%" align="top">
  <img src="Documentation/samples/Desktop/Screenshot%202021-07-15%20at%2002-15-34%20One%20Music.png" alt="Desktop: home page with a query typed in" width="32%" align="top">
</p>

<p align="center">
  <img src="Documentation/samples/Desktop/Screenshot%202021-07-15%20at%2002-27-56%20One%20Music.png" alt="Desktop: results for a song" width="19%" align="top">
  <img src="Documentation/samples/Desktop/Screenshot%202021-07-15%20at%2002-29-38%20One%20Music.png" alt="Desktop: a Spotify song ready to play" width="19%" align="top">
  <img src="Documentation/samples/Desktop/Screenshot%202021-07-15%20at%2002-33-07%20One%20Music.png" alt="Desktop: a YouTube video ready to play" width="19%" align="top">
  <img src="Documentation/samples/Desktop/Screenshot%202021-07-15%20at%2002-35-39%20One%20Music.png" alt="Desktop: a Spotify song playing" width="19%" align="top">
  <img src="Documentation/samples/Desktop/Screenshot%202021-07-15%20at%2002-39-47%20One%20Music.png" alt="Desktop: a YouTube video playing" width="19%" align="top">
</p>

### Tablet

<p align="center">
  <img src="Documentation/samples/Tablet/Screenshot%202021-07-15%20at%2002-41-10%20One%20Music.png" alt="Tablet: home page with the Spotify login" width="32%" align="top">
  <img src="Documentation/samples/Tablet/Screenshot%202021-07-15%20at%2002-41-31%20One%20Music.png" alt="Tablet: home page after logging in" width="32%" align="top">
  <img src="Documentation/samples/Tablet/Screenshot%202021-07-15%20at%2002-42-03%20One%20Music.png" alt="Tablet: home page with a query typed in" width="32%" align="top">
</p>

<p align="center">
  <img src="Documentation/samples/Tablet/Screenshot%202021-07-15%20at%2002-28-56%20One%20Music.png" alt="Tablet: results for a song" width="19%" align="top">
  <img src="Documentation/samples/Tablet/Screenshot%202021-07-15%20at%2002-32-08%20One%20Music.png" alt="Tablet: a YouTube video ready to play" width="19%" align="top">
  <img src="Documentation/samples/Tablet/Screenshot%202021-07-15%20at%2002-32-34%20One%20Music.png" alt="Tablet: a Spotify song ready to play" width="19%" align="top">
  <img src="Documentation/samples/Tablet/Screenshot%202021-07-15%20at%2002-36-46%20One%20Music.png" alt="Tablet: a Spotify song playing" width="19%" align="top">
  <img src="Documentation/samples/Tablet/Screenshot%202021-07-15%20at%2002-37-39%20One%20Music.png" alt="Tablet: a YouTube video playing" width="19%" align="top">
</p>

### Phone

<p align="center">
  <img src="Documentation/samples/Mobile/Screenshot%202021-07-15%20at%2002-44-19%20One%20Music.png" alt="Mobile: home page with the Spotify login" width="24%" align="top">
  <img src="Documentation/samples/Mobile/Screenshot%202021-07-15%20at%2002-44-26%20One%20Music.png" alt="Mobile: home page after logging in" width="24%" align="top">
  <img src="Documentation/samples/Mobile/Screenshot%202021-07-15%20at%2002-44-55%20One%20Music.png" alt="Mobile: home page with a query typed in" width="24%" align="top">
  <img src="Documentation/samples/Mobile/Screenshot%202021-07-15%20at%2002-45-10%20One%20Music.png" alt="Mobile: results for a song" width="24%" align="top">
</p>

<p align="center">
  <img src="Documentation/samples/Mobile/Screenshot%202021-07-15%20at%2002-45-18%20One%20Music.png" alt="Mobile: a Spotify song ready to play" width="24%" align="top">
  <img src="Documentation/samples/Mobile/Screenshot%202021-07-15%20at%2002-45-35%20One%20Music.png" alt="Mobile: a YouTube video ready to play" width="24%" align="top">
  <img src="Documentation/samples/Mobile/Screenshot%202021-07-15%20at%2002-47-23%20One%20Music.png" alt="Mobile: a Spotify song asking for the Spotify app" width="24%" align="top">
  <img src="Documentation/samples/Mobile/Screenshot%202021-07-15%20at%2002-49-15%20One%20Music.png" alt="Mobile: a YouTube video playing" width="24%" align="top">
</p>

## The Logo

All of the logos were made with Canva. These are some of the versions that led to the final one, on the right.

<p align="center">
  <img src="Documentation/logos/one_music-short-1.0.jpg" alt="Version 1.0: a raised fist over a red record" width="90">
  <img src="Documentation/logos/one_music-short-2.1.svg" alt="Version 2.1: a rainbow play button in drawn circles" width="90">
  <img src="Documentation/logos/one_music-short-2.2-bold-shine.svg" alt="Version 2.2: a bold ring with dots" width="90">
  <img src="Documentation/logos/one_music-short-2.3.0.svg" alt="Version 2.3: two plain rings" width="90">
  <img src="Documentation/logos/one_music-short-2.4.0.svg" alt="Version 2.4: a red brush stroke" width="90">
  <img src="Documentation/logos/one_music-short-3.0.svg" alt="Version 3.0: a red ring" width="90">
  <img src="public/img/logo/one_music-short-4.0.svg" alt="Version 4.0: the final logo, a rainbow play button on a white circle" width="90">
</p>

## Setup

One Music needs Node.js 22.12 or later and a key for the [YouTube Data API v3](https://console.cloud.google.com/apis/library/youtube.googleapis.com).

1. Install the packages with `npm install`.
2. Copy `.env.example` to `.env` and fill in `YOUTUBE_API_KEY`.
3. Run `npm run dev` and open `http://localhost:3000`.
4. Run `npm test` to run the tests. They do not need a key.

To switch Spotify on, fill in the other four values in `.env` as well. They are the client ID and secret of a Spotify app, the address of a MongoDB database, and any long random text for `COOKIE_KEY`. The Spotify app also needs `http://127.0.0.1:3000/auth/spotify/redirect` as a redirect address, and the login works only when the app is opened at `http://127.0.0.1:3000`.

`netlify.toml` and the functions in `netlify/functions` run the same app on Netlify.

## Versions

- [v1.0.0](https://github.com/1varunvc/one-music/releases/tag/v1.0.0) from June 2021 has the backend only.
- [v2.0.0](https://github.com/1varunvc/one-music/releases/tag/v2.0.0) from July 2021 is the original app.
- v3.0.0 is the version on the live site. It repairs the app so that it can stay online, and adds the story on the home page.

## Known Limits

- YouTube allows 100 searches a day, which is about 33 new queries. After that, the site shows the song from the screenshots until midnight Pacific Time. Results are kept for a week, so a repeated query does not count.
- Google may switch off a key that is unused for 90 days, so a scheduled function runs one search a month. If the key is switched off anyway, the site shows the same song instead of search results.
- The Spotify results have not been updated since 2021 and are not tested against the current Spotify service.
- This repository is complete and no longer maintained.

## Credits

- [The Complete Full-Stack Web Development Bootcamp](https://www.udemy.com/course/the-complete-web-development-bootcamp/) by Angela Yu taught me the fundamentals.
- [Net Ninja](https://www.youtube.com/@NetNinja) taught me OAuth with a series on Passport.js.
- [Fireship](https://www.youtube.com/@Fireship) taught me CSS Grid.
- The people of [Stack Overflow](https://stackoverflow.com) answered my questions.

## License

One Music is available under the [MIT License](LICENSE). It uses YouTube API Services, and it is not affiliated with YouTube or Spotify.
