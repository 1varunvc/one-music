// The song from the 2021 screenshots, in the same shape as the search results.
// It fills the page when YouTube search is unavailable, so there is always something to play.
const handPicked = (id, title, channel) => ({
    id: id,
    thumb: "https://i.ytimg.com/vi/" + id + "/default.jpg",
    title: title,
    channel: channel
});

module.exports = {
    ytQueryAppJs: [
        handPicked("hXP2fWIJZKA", "Look Up At The Stars (Lyric Video)", "Shawn Mendes"),
        handPicked("QRAPf2MdT7w", "Look Up At The Stars (Live from Wonder: The Experience)", "Shawn Mendes")
    ],
    ytCoverUniqueAppJs: [
        handPicked("25jOlCanFyI", "Look Up At The Stars, covered by YANGYANG", "WayV"),
        handPicked("PB9WOIA2ohQ", "Look Up At The Stars, acoustic cover", "Aarik Ibanez Garware")
    ],
    ytLiveUniqueAppJs: [
        handPicked("BF2SA7OaEr4", "Look Up At The Stars (Live From A Wonder Concert & Conversation)", "shawnpl"),
        handPicked("qhzL91jns08", "Look Up At The Stars, live in Portland, Oregon", "Dylan Flores")
    ]
};
