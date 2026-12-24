
document.addEventListener("DOMContentLoaded", function () {

    const MENU_URL =
        "https://jaydipraithatha10.github.io/jyoti-digital-menu/";

    const productNameInput = document.getElementById("productName");
    const imageNameInput = document.getElementById("imageName");
    const createButton = document.getElementById("createProduct");

    const poster = document.getElementById("productPoster");
    const previewName = document.getElementById("previewName");

    let productName = "Sing Chikki";
    let imageName = "jyoti_sing_chikki.webp";

    let productImageURL = new URL(imageName, window.location.href).href;

    // CREATE PRODUCT

    createButton.addEventListener("click", function () {

        const enteredName = productNameInput.value.trim();
        const enteredImage = imageNameInput.value.trim();

        if (!enteredName || !enteredImage) {
            alert("Please enter Product Name and Photo Filename.");
            return;
        }

        productName = enteredName;
        imageName = enteredImage;

        productImageURL =
            new URL(imageName, window.location.href).href;

        poster.src = productImageURL;
        poster.alt = productName + " - Jyoti Gruh Udhyog";

        previewName.textContent = productName;

        poster.onload = function () {
            alert("Product created successfully!");
        };

        poster.onerror = function () {
            alert("Photo not found. Check GitHub photo filename.");
        };

    });

    // LOAD PRODUCT FROM URL

    const params = new URLSearchParams(window.location.search);

    const urlName = params.get("name");
    const urlImage = params.get("image");

    if (urlName && urlImage) {

        productName = urlName;
        imageName = urlImage;

        productImageURL =
            new URL(imageName, window.location.href).href;

        productNameInput.value = productName;
        imageNameInput.value = imageName;

        previewName.textContent = productName;
        poster.src = productImageURL;
        poster.alt = productName;

    }

    // SHARE MESSAGE

    function getShareMessage() {

        return (
            "🪔 JYOTI GRUH UDHYOG - RAJKOT\n\n" +
            productName + "\n" +
            "Premium Quality • Premium Taste\n\n" +
            "🛒 VISIT OUR WEBSITE & ORDER NOW:\n" +
            MENU_URL +
            "\n\n📞 9712149344"
        );

    }

    // SHARE PRODUCT PHOTO + WEBSITE LINK

    async function shareProductPhoto() {

        try {

            const response = await fetch(productImageURL);

            if (!response.ok) {
                throw new Error("Photo not found");
            }

            const blob = await response.blob();

            const file = new File(
                [blob],
                "jyoti-product.webp",
                { type: blob.type || "image/webp" }
            );

            if (
                navigator.canShare &&
                navigator.canShare({
                    files: [file]
                })
            ) {

                await navigator.share({
                    title: productName + " - Jyoti Gruh Udhyog",
                    text: getShareMessage(),
                    files: [file]
                });

            } else {

                alert(
                    "Photo sharing is not supported. Please download the photo and share it with the website link."
                );

            }

        } catch (error) {

            console.error(error);
            alert("Unable to share photo. Please check the photo filename.");

        }

    }

    // SHARE PHOTO BUTTON

    document.getElementById("sharePhoto")
        .addEventListener("click", shareProductPhoto);

    // WHATSAPP SHARE

    document.getElementById("whatsappShare")
        .addEventListener("click", shareProductPhoto);

    // FACEBOOK SHARE

    document.getElementById("facebookShare")
        .addEventListener("click", function () {

            const facebookURL =
                "https://www.facebook.com/sharer/sharer.php?u=" +
                encodeURIComponent(MENU_URL);

            window.open(
                facebookURL,
                "_blank",
                "width=650,height=550"
            );

        });

    // INSTAGRAM SHARE

    document.getElementById("instagramShare")
        .addEventListener("click", shareProductPhoto);

    // COPY WEBSITE LINK

    document.getElementById("copyLink")
        .addEventListener("click", async function () {

            try {

                await navigator.clipboard.writeText(MENU_URL);
                alert("Jyoti Digital Menu link copied!");

            } catch (error) {

                prompt("Copy Website Link:", MENU_URL);

            }

        });

    // DOWNLOAD PRODUCT PHOTO

    document.getElementById("downloadPhoto")
        .addEventListener("click", function () {

            const link = document.createElement("a");

            link.href = productImageURL;
            link.download = imageName;

            document.body.appendChild(link);
            link.click();
            link.remove();

        });

});
