const {test, beforeEach, afterEach, mock} = require("node:test");
const assert = require("node:assert");
const axios = require("axios");
const {fetchYouTubeResults} = require("../services/youtubeService");
const app = require("../app");

// Builds one video the way the YouTube API returns it.
const video = (id, channel) => ({
    id: {videoId: id},
    snippet: {
        title: "Title &amp; " + id,
        channelTitle: channel,
        thumbnails: {default: {url: "https://i.ytimg.com/vi/" + id + "/default.jpg"}}
    }
});

let answers;
let searches;

beforeEach(() => {
    searches = [];
    mock.method(axios, "get", async (url, {params}) => {
        searches.push([params.q, params.maxResults]);
        return {data: {items: answers[params.q] || []}};
    });
});

afterEach(() => mock.restoreAll());

test("a cover by the same channel as a top result keeps its own details", async () => {
    answers = {
        "song": [video("top1", "Artist"), video("top2", "Lyrics")],
        "song cover": [video("top2", "Lyrics"), video("cover1", "Artist"), video("cover2", "Bob")],
        "song live": [video("cover2", "Bob"), video("live1", "Artist")]
    };

    const results = await fetchYouTubeResults("song");

    const rows = (list) => list.map((row) => [row.id, row.title, row.channel]);
    assert.deepStrictEqual(rows(results.ytQueryAppJs), [["top1", "Title & top1", "Artist"], ["top2", "Title & top2", "Lyrics"]]);
    assert.deepStrictEqual(rows(results.ytCoverUniqueAppJs), [["cover1", "Title & cover1", "Artist"], ["cover2", "Title & cover2", "Bob"]]);
    assert.deepStrictEqual(rows(results.ytLiveUniqueAppJs), [["live1", "Title & live1", "Artist"]]);
});

test("a query that says 'cover' is fetched once and fills two sections", async () => {
    answers = {"song Cover": ["1", "2", "3", "4", "5", "6"].map((id) => video(id, "Channel " + id))};

    const results = await fetchYouTubeResults("song Cover");

    assert.deepStrictEqual(searches, [["song Cover", 8], ["song live", 4]]);
    assert.deepStrictEqual(results.ytQueryAppJs.map((row) => row.id), ["1", "2", "3", "4"]);
    assert.deepStrictEqual(results.ytCoverUniqueAppJs.map((row) => row.id), ["5", "6"]);
});

test("a word that only contains 'live' is an ordinary query", async () => {
    answers = {};

    await fetchYouTubeResults("Alive");

    assert.deepStrictEqual(searches, [["Alive", 4], ["Alive cover", 4], ["Alive live", 4]]);
});

// Requests a page from the real app on a free port.
async function request(path) {
    const server = app.listen(0);
    try {
        return await fetch("http://localhost:" + server.address().port + path, {redirect: "manual"});
    } finally {
        server.close();
    }
}

test("a search without words returns to the home page", async () => {
    const response = await request("/search");

    assert.strictEqual(response.status, 302);
    assert.strictEqual(response.headers.get("location"), "/");
    assert.deepStrictEqual(searches, []);
});

test("an address with a list or an object instead of words returns to the home page", async () => {
    for (const value of ["[]=song", "[toString]=song", "=one&queryValue=two"]) {
        const response = await request("/search?queryValue" + value);

        assert.strictEqual(response.headers.get("location"), "/");
    }
    assert.deepStrictEqual(searches, []);
});

test("one failed search keeps the other results, and the page is not cached", async () => {
    mock.method(axios, "get", async (url, {params}) => {
        if (params.q === "song live") throw new Error("Request failed");
        return {data: {items: [video(params.q, "Artist")]}};
    });

    const response = await request("/search?queryValue=song");
    const page = await response.text();

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.headers.get("cache-control"), "no-store");
    assert.strictEqual(response.headers.get("netlify-cdn-cache-control"), null);
    assert.match(page, /data-youtube-id="song cover"/);
    assert.doesNotMatch(page, /Search is resting/);
});

test("a failed search shows the hand-picked songs and is not cached", async () => {
    mock.method(axios, "get", async () => {
        throw Object.assign(new Error("Request failed"), {response: {status: 403}, config: {params: {key: "secret-key"}}});
    });
    const log = mock.method(console, "error", () => {});

    const response = await request("/search?queryValue=song");
    const page = await response.text();

    assert.strictEqual(response.status, 503);
    assert.strictEqual(response.headers.get("cache-control"), "no-store");
    assert.match(page, /Search is resting/);
    assert.match(page, /Look Up At The Stars \(Lyric Video\)/);
    assert.strictEqual(log.mock.calls[0].arguments.join(" ").includes("secret-key"), false);
});

test("the monthly search uses one search, and a failure does not log the key", async () => {
    const {default: monthlySearch} = await import("../netlify/functions/monthly-search.js");
    const log = mock.method(console, "log", () => {});
    const errorLog = mock.method(console, "error", () => {});
    answers = {"Look Up At The Stars": [video("1", "Shawn Mendes")]};

    await monthlySearch();
    mock.method(axios, "get", async () => {
        throw Object.assign(new Error("Request failed"), {response: {status: 403}, config: {params: {key: "secret-key"}}});
    });
    await monthlySearch();

    assert.deepStrictEqual(searches, [["Look Up At The Stars", 4]]);
    assert.strictEqual(log.mock.calls[0].arguments[0], "The monthly search found 1 videos.");
    assert.deepStrictEqual(errorLog.mock.calls[0].arguments, ["The monthly search failed: 403"]);
});

test("the Netlify function answers a check of an old page with the full page", async () => {
    const {default: handler} = await import("../netlify/functions/app.js");
    answers = {"song": [video("top1", "Artist")]};
    const ask = (headers) => handler(new Request("https://one-music.test/search?queryValue=song", {headers: headers}), {});

    const first = await ask({});
    const second = await ask({"if-none-match": first.headers.get("etag")});

    assert.strictEqual(second.status, 200);
    assert.match(await second.text(), /data-youtube-id="top1"/);
});
