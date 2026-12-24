

/* =====================================
   JYOTI GRUH UDHYOG
   CTA BUTTON SCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const shopButton = document.querySelector(".shop-btn");

    const websiteURL =
        "https://jaydipraithatha10.github.io/jyoti-digital-menu/";

    if (shopButton) {

        shopButton.setAttribute("href", websiteURL);

        shopButton.addEventListener("click", function () {

            console.log("Jyoti Gruh Udhyog - Shop Now Clicked");

        });

    }

    console.log("Jyoti CTA Website Ready!");

});
