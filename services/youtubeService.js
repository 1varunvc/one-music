const axios = require("axios");
const he = require("he");
const keys = require("../config/keys");

// Whole words only, so that "Alive" or "Oliver" is not mistaken for a search for live performances.
const COVER = /\bcovers?\b/gi;
const LIVE = /\blive\b/gi;

// This function GETs data, parses it, and returns one object for each video.
async function ytAxiosGetFunc(query, maxResults) {
    const ytResponse = await axios({
        url: "https://www.googleapis.com/youtube/v3/search",
        method: "get",
        params: {
            key: keys.google.apiKey,
            part: "snippet",
            order: "relevance",
            type: "video",
            videoEmbeddable: true,
            q: query,
            maxResults: maxResults
        }
    });

    return ytResponse.data.items.map((item) => ({
        id: item.id.videoId,
        thumb: item.snippet.thumbnails.default.url,
        title: he.decode(item.snippet.title),
        channel: he.decode(item.snippet.channelTitle)
    }));
}

// https://stackoverflow.com/a/14930567/14597561
// Videos are compared by their id, so every row keeps its own thumbnail, title, and channel.
function compareAndRemove(removeFromThis, compareToThis) {
    const idsToRemove = compareToThis.map((video) => video.id);
    return removeFromThis.filter((video) => !idsToRemove.includes(video.id));
}

async function fetchYouTubeResults(query) {
    const isCoverQuery = query.search(COVER) !== -1;
    const isLiveQuery = query.search(LIVE) !== -1;

    const [ytResult, ytCoverResult, ytLiveResult] = await Promise.all([
        // Fetching top results related to user's query.
        // A query that already says 'cover' or 'live' fetches 8. The first 4 are the top results and the other 4 fill its own section.
        ytAxiosGetFunc(query, (isCoverQuery || isLiveQuery) ? 8 : 4),

        // Fetching 'cover' songs related to user's query.
        isCoverQuery ? [] : ytAxiosGetFunc(isLiveQuery ? query.replace(LIVE, "cover") : query + " cover", 4),

        // Fetching 'live performances' related to user's query.
        isLiveQuery ? [] : ytAxiosGetFunc(isCoverQuery ? query.replace(COVER, "live") : query + " live", 4)
    ]);

    const ytQueryAppJs = ytResult.slice(0, 4);
    const ytRemainingResult = ytResult.slice(4);

    // Removing redundant values.
    const ytCoverUniqueAppJs = compareAndRemove(isCoverQuery ? ytRemainingResult : ytCoverResult, ytQueryAppJs);
    const ytLiveUniqueAppJs = compareAndRemove(isLiveQuery ? ytRemainingResult : ytLiveResult, ytQueryAppJs.concat(ytCoverUniqueAppJs));

    return {
        ytQueryAppJs: ytQueryAppJs,
        ytCoverUniqueAppJs: ytCoverUniqueAppJs,
        ytLiveUniqueAppJs: ytLiveUniqueAppJs
    };
}

module.exports = {fetchYouTubeResults};
