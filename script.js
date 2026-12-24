
/* =====================================
   JYOTI CTA
   SOCIAL MARKETING SYSTEM
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const params = new URLSearchParams(location.search);

    const productName = params.get("name") || "Sing Chikki";
    const imageName = params.get("image") || "jyoti_sing_chikki.webp";

    const poster = document.getElementById("productPoster");

    const shopURL =
        "https://jaydipraithatha10.github.io/jyoti-digital-menu/";

    const pageURL = window.location.href;

    const imageURL = new URL(imageName, location.href);

    poster.src = imageURL.href;
    poster.alt = productName + " - Jyoti Gruh Udhyog";

    // MARKETING MESSAGE

    const message =
        "🪔 JYOTI GRUH UDHYOG - RAJKOT\n\n" +
        "Premium " + productName + "\n" +
        "Premium Quality • Premium Taste\n\n" +
        "🛒 SHOP NOW 👇\n" +
        shopURL +
        "\n\n📞 9712149344";

    // GET PRODUCT PHOTO

    async function getPhoto() {

        const response = await fetch(imageURL.href);

        if (!response.ok) {
            throw new Error("Product photo not found");
        }

        const blob = await response.blob();

        return new File(
            [blob],
            productName.replace(/[^a-z0-9]/gi, "-") + ".webp",
            { type: blob.type || "image/webp" }
        );
    }

    // SHARE PHOTO + SHOP LINK

    document.getElementById("sharePhoto")
        .addEventListener("click", async () => {

            try {

                const file = await getPhoto();

                if (navigator.canShare &&
                    navigator.canShare({ files: [file] })) {

                    await navigator.share({
                        files: [file],
                        title: productName,
                        text: message
                    });

                } else {

                    alert("Photo sharing is not supported. Please download the poster.");

                }

            } catch (error) {
                console.error(error);
                if (error.name !== "AbortError") {
                    alert("Unable to share photo. Please try again.");
                }
            }
        });

    // WHATSAPP SHARE

    document.getElementById("whatsappShare")
        .addEventListener("click", () => {

            const url =
                "https://wa.me/?text=" +
                encodeURIComponent(message + "\n" + pageURL);

            window.open(url, "_blank");

        });

    // FACEBOOK SHARE

    document.getElementById("facebookShare")
        .addEventListener("click", () => {

            const url =
                "https://www.facebook.com/sharer/sharer.php?u=" +
                encodeURIComponent(pageURL);

            window.open(url, "_blank");

        });

    // INSTAGRAM PHOTO SHARE

    document.getElementById("instagramShare")
        .addEventListener("click", async () => {

            try {

                const file = await getPhoto();

                if (navigator.canShare &&
                    navigator.canShare({ files: [file] })) {

                    await navigator.share({
                        files: [file],
                        title: productName,
                        text: message
                    });

                } else {

                    alert("Please download the poster and upload it to Instagram Story.");

                }

            } catch (error) {
                console.error(error);
                if (error.name !== "AbortError") {
                    alert("Unable to share poster.");
                }
            }

        });

    // COPY SHOP LINK

    document.getElementById("copyLink")
        .addEventListener("click", async () => {

            try {

                await navigator.clipboard.writeText(pageURL);
                alert("Product SHOP NOW link copied!");

            } catch (error) {

                alert("Unable to copy link.");

            }

        });

    // DOWNLOAD POSTER

    document.getElementById("downloadPhoto")
        .addEventListener("click", () => {

            const link = document.createElement("a");

            link.href = imageURL.href;
            link.download =
                productName.replace(/[^a-z0-9]/gi, "-") + ".webp";

            document.body.appendChild(link);
            link.click();
            link.remove();

        });

    console.log("Jyoti Social Marketing System Ready!");

});
