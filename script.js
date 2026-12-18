
/* NEXORA JAVASCRIPT */

document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to NEXORA!");

    const menuButton = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (menuButton && navMenu) {

        menuButton.addEventListener("click", function () {
            navMenu.classList.toggle("active");
        });

        const navLinks = navMenu.querySelectorAll("a");

        navLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("active");
            });
        });
    }

});

