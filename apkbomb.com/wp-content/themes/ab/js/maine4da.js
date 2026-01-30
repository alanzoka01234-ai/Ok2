/* Header */
var el = document.documentElement;
var scrollToTopBtn = document.querySelector(".scroll-up");
var mmbtn = document.querySelector(".mobile-menu-btn");
var msbtn = document.querySelector(".mobile-search-btn");
var msclose = document.querySelector(".mobile-search-close");
var hmenu = document.querySelector(".apk-header-menu");
var hsearch = document.querySelector(".apk-header-search");

window.onload = function () { el.classList.remove('load'); };
window.onscroll = function() { scrollFunction(); };
function scrollFunction() {
    const hd = document.getElementById("apk-header");
    const hmpos = hd.offsetHeight;
    if (document.body.scrollTop > hmpos || el.scrollTop > hmpos) {
        el.classList.add("scroll");
    } else {
        el.classList.remove("scroll");
    }
};
scrollToTopBtn.addEventListener("click", scrollToTop);
function scrollToTop() {
    window.scrollTo({
        top: 0, behavior: "smooth"
    });
};

mmbtn.addEventListener("click", oMenu);
function oMenu() {
    el.classList.toggle("mm");
    setTimeout(function () { hmenu.classList.toggle("open"); },10);
    return false;
};

msbtn.addEventListener("click", oSearch);
msclose.addEventListener("click", oSearch);
function oSearch() {
    el.classList.toggle("ms");
    setTimeout(function () { hsearch.classList.toggle("open"); },10);
    return false;
};

var darkMode = false;
if (window.matchMedia('(prefers-color-scheme: dark)').matches) { darkMode = true; }
if (localStorage.getItem('theme') === 'dark') {
    darkMode = true;
} else if (localStorage.getItem('theme') === 'light') {
    darkMode = false;
}
if (darkMode) {
    document.documentElement.classList.toggle('dark');
}
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('mod-toggle').addEventListener('click', () => {
        document.documentElement.classList.toggle('dark');
        localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    });
});

jQuery(document).ready(function($) {
    $('.rate-stars .rating_on').on('click', function() {
        var rating = $(this).text();
        var post_id = $(this).closest('.unit-rating').data('post-id');
        var nonce = $('#post-ratings-' + post_id).data('nonce');  // Используем nonce из HTML

        // AJAX запрос
        $.ajax({
            url: ajax_object.ajax_url,
            type: 'POST',
            data: {
                action: 'do_post_rating',
                rating: rating,
                post_id: post_id,
                security: nonce,  // Передаем nonce
            },
            success: function(response) {
                var rateStars = $('#post-ratings-' + post_id + ' .rate-stars');
                if (response.success) {
                    // Показываем сообщение "Thanks for rating"
                    rateStars.html('<div class="voted_title">Thanks for rating</div>');
                } else {
                    // Показываем сообщение "You have already voted"
                    rateStars.html('<div class="error_title">' + response.data.message + '</div>');
                }
            },
            error: function() {
                alert('Что-то пошло не так. Пожалуйста, попробуйте позже.');
            }
        });
    });
});
