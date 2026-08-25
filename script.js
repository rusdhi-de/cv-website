// Change navbar background when scrolling

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.background = "#030712";
    } else {
        navbar.style.background = "#111827";
    }

});


// Current year

const year = new Date().getFullYear();

document.querySelector("footer p").innerHTML =
    `© ${year} Ahammed Rusdhi. All Rights Reserved.`;
