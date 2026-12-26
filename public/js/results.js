$(document).ready(function () {
    if ($(window).width() > 767) {
        $(".logo").attr("src", "/img/logo/one_music-short-4.0-long-2.0.svg");
    }

    // Change the background when hovering over the search results.
    $('.item').hover(function () {
        $(this).animate({'backgroundColor': '#171717'}, 100);
    }, function () {
        $(this).animate({'backgroundColor': 'black'}, 200);
    });

    // Recognise clicks on the search results and display the content in the nowPlayingContainer.
    // Every item carries the id of what it plays, so this works for any number of results.
    $('.contentContainer').on('click', '.item', function () {
        const youtubeId = $(this).data('youtube-id');

        if (youtubeId) {
            play('nowPlayingYt', $("<iframe width='560' height='315' title='YouTube video player' frameborder='0' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture' allowfullscreen></iframe>")
                .attr('src', 'https://www.youtube.com/embed/' + youtubeId));
        } else {
            // For example, 'track/<id>', 'artist/<id>', or 'album/<id>'.
            play('nowPlayingSpotify', $("<iframe width='300' height='380' title='Spotify player' frameborder='0' allowtransparency='true' allow='encrypted-media'></iframe>")
                .attr('src', 'https://open.spotify.com/embed/' + $(this).data('spotify')));
        }
    });

    // The items are not real buttons, so the keyboard needs its own way to press them.
    $('.contentContainer').on('keydown', '.item', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            $(this).trigger('click');
        }
    });

    function play(containerClass, iframe) {
        $(".nowPlayingContainer").html(
            "<h3 class='itemHeading' style='padding-top: 1rem; margin-top: 0rem; margin-bottom: 1rem;'>Now Playing</h3>"
        ).append($("<div>").addClass(containerClass).append(iframe));

        // Moving the focus lets a screen reader announce the player, and the next Tab goes into it.
        $(".nowPlayingContainer .itemHeading").attr("tabindex", -1).trigger("focus");

        $('html, body').animate({
            scrollTop: $(".nowPlayingContainer").offset().top
        }, 50);
    }
});
