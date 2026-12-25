// Arrows are for a mouse on a wide screen. Everything else swipes, and shows
// part of the next card as the hint that there is more.
// Keep this query the same as the one around .carousel-arrow in app.css: some
// phones report a mouse-like pointer, so the width is checked as well.
const hasArrows = window.matchMedia(
    "(min-width: 768px) and (hover: hover) and (pointer: fine)"
).matches;
const partOfNext = hasArrows ? 0 : 0.25;

// The arrows sit beside the cover, not beside the cover plus its title.
function setArrowHeight(swiper) {
    const card = swiper.el.querySelector(".post-card img, .event-card");
    if (card) {
        swiper.el.style.setProperty("--arrow-height", card.offsetHeight + "px");
    }
}

document.querySelectorAll(".netflix-slider .swiper").forEach((el) => {
    const isEvents = el.querySelector(".event-card") !== null;
    const wide = (count) => ({
        slidesPerView: count + partOfNext,
        slidesPerGroup: hasArrows ? count : 1,
    });

    new Swiper(el, {
        // Event cards are mostly text, so they get more room on a phone.
        slidesPerView: isEvents ? 1.5 : 2.25,
        spaceBetween: 10,
        speed: 400,
        freeMode: { enabled: true, sticky: true },
        mousewheel: { forceToAxis: true },
        navigation: {
            nextEl: el.querySelector(".carousel-next"),
            prevEl: el.querySelector(".carousel-prev"),
        },
        breakpoints: {
            640: wide(3),
            768: wide(4),
            1024: wide(5),
        },
        on: { afterInit: setArrowHeight, resize: setArrowHeight },
    });
});
