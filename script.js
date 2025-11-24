$(document).ready(function () {

    // 1️⃣ Console status message (for debugging)
    console.log("Website Loaded Successfully");

    // 2️⃣ Highlight active navigation link automatically
    let currentPage = window.location.pathname.split("/").pop();
    $("a").each(function () {
        if ($(this).attr("href") === currentPage) {
            $(this).addClass("active-link");
        }
    });

    // 3️⃣ Smooth scroll to top when page loads
    $("html, body").animate({ scrollTop: 0 }, 600);

    // 4️⃣ Button click animation
    $(".home-btn, .btn").on("click", function () {
        $(this).css({
            "transform": "scale(0.95)",
            "transition": "0.1s"
        });

        let btn = this;
        setTimeout(function () {
            $(btn).css("transform", "scale(1)");
        }, 120);
    });

    // 5️⃣ Fade-in animation for main box
    $(".resume-box, .home-box").css("opacity", "0");
    $(".resume-box, .home-box").animate({ opacity: 1 }, 800);

});