
/* =====================================
   JYOTI CTA
   DYNAMIC PRODUCT SYSTEM V2
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const params = new URLSearchParams(window.location.search);

    const defaultImage = "jyoti_sing_chikki.webp";
    const imageName = params.get("image") || defaultImage;
    const productName = params.get("name") || "Sing Chikki";

    const poster = document.getElementById("productPoster");
    const shopButton = document.querySelector(".shop-btn");
    const shareButton = document.getElementById("sharePhoto");
    const downloadButton = document.getElementById("downloadPhoto");

    const imageURL = new URL(imageName, window.location.href);

    poster.src = imageURL.href;
    poster.alt = productName + " - Jyoti Gruh Udhyog";

    shopButton.href =
        "https://jaydipraithatha10.github.io/jyoti-digital-menu/";

    // SHARE PRODUCT PHOTO

    shareButton.addEventListener("click", async () => {

        try {

            const response = await fetch(imageURL.href);

            if (!response.ok) {
                throw new Error("Image not found");
            }

            const blob = await response.blob();

            const file = new File(
                [blob],
                productName.replace(/\s+/g, "-") + ".webp",
                { type: blob.type || "image/webp" }
            );

            if (navigator.canShare &&
                navigator.canShare({ files: [file] })) {

                await navigator.share({
                    files: [file],
                    title: productName,
                    text: "Jyoti Gruh Udhyog - " + productName
                });

            } else {

                alert("Direct photo sharing is not supported. Please download the photo.");

            }

        } catch (error) {

            console.error(error);
            alert("Photo share failed. Please try downloading.");

        }

    });

    // DOWNLOAD PHOTO

    downloadButton.addEventListener("click", () => {

        const link = document.createElement("a");

        link.href = imageURL.href;
        link.download = productName.replace(/\s+/g, "-") + ".webp";

        document.body.appendChild(link);
        link.click();
        link.remove();

    });

    console.log("Jyoti CTA Dynamic System Ready!");

});
