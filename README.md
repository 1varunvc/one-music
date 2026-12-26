<div align="center">

<a href="https://one-music-varun.netlify.app"><img src="public/img/logo/one_music-short-2.3.3-long-2.0-loop_count-1.gif" alt="One Music" width="420"></a>

# One Music

**One-stop music search and play, built by hand in 2021.**

[Open the App](https://one-music-varun.netlify.app) | [The Story](#the-story) | [Screenshots](#screenshots-from-2021) | [Setup](#setup) | [Snyder, the Rewrite](https://github.com/1varunvc/snyder)

<img src="Documentation/screenshots/desktop-youtube.jpg" alt="One Music in 2021, with a YouTube video playing above the search results" width="720">

</div>

## The Story

One Music began in 2021 as a college project, with one idea: a single search box for both Spotify and YouTube.

It took two months to build. The first went into the backend, where two very different services had to answer the same search. The second went into the interface, designed for phones first and then for larger screens. Most of the skills were picked up along the way, from tutorials and from patient answers on Stack Overflow. What started as bare bricks slowly became a house worth living in.

The project later caught the interest of an interviewer at 3Pillar and led to a job there.

Its backend was never designed to grow, so the ideas that followed went into a new project, [Snyder](https://github.com/1varunvc/snyder).

One Music itself is kept the way an early drawing is kept: as it was made. Repairs keep it running, but its look and its ideas are still those of 2021.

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

The original app, with Spotify and YouTube working together:

<p align="center">
  <img src="Documentation/screenshots/phone-home.jpg" alt="Phone: home page" width="24%">
  <img src="Documentation/screenshots/phone-results.jpg" alt="Phone: results from Spotify and YouTube" width="24%">
  <img src="Documentation/screenshots/phone-spotify.jpg" alt="Phone: a Spotify song in the player" width="24%">
  <img src="Documentation/screenshots/phone-youtube.jpg" alt="Phone: a YouTube video in the player" width="24%">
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
- [v3.0.0](https://github.com/1varunvc/one-music/releases/tag/v3.0.0) is the version on the live site. It repairs the app so that it can stay online, and adds the story on the home page.

## Known Limits

- YouTube allows 100 searches a day, which is about 33 new queries. After that, the site shows a few hand-picked videos until midnight Pacific Time. Results are kept for a week, so a repeated query does not count.
- Google may switch off a key that is unused for 90 days, so a scheduled function runs one search a month. If the key is switched off anyway, the site shows the same videos instead of search results.
- The Spotify results have not been updated since 2021 and are not tested against the current Spotify service.
- This repository is complete and no longer maintained.

## Credits

- [The Complete Full-Stack Web Development Bootcamp](https://www.udemy.com/course/the-complete-web-development-bootcamp/) by Angela Yu covered the fundamentals.
- [Net Ninja](https://www.youtube.com/@NetNinja) explained OAuth in a series on Passport.js.
- [Fireship](https://www.youtube.com/@Fireship) explained CSS Grid.
- The [Stack Overflow](https://stackoverflow.com) community answered the questions in between.

## License

One Music is available under the [MIT License](LICENSE). It uses YouTube API Services, and it is not affiliated with YouTube or Spotify.
