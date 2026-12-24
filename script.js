
document.addEventListener("DOMContentLoaded", function () {

    const productNameInput = document.getElementById("productName");
    const imageNameInput = document.getElementById("imageName");
    const createButton = document.getElementById("createProduct");
    const resultBox = document.getElementById("productLinkResult");

    const poster = document.getElementById("productPoster");

    const shopURL = "https://jaydipraithatha10.github.io/jyoti-digital-menu/";

    let currentProductURL = window.location.href;

    function getProductURL(name, image) {
        const baseURL = window.location.origin + window.location.pathname;

        return baseURL +
            "?name=" + encodeURIComponent(name) +
            "&image=" + encodeURIComponent(image);
    }

    // CREATE PRODUCT

    createButton.addEventListener("click", function () {

        const productName = productNameInput.value.trim();
        const imageName = imageNameInput.value.trim();

        if (!productName || !imageName) {
            alert("Please enter Product Name and Photo Filename.");
            return;
        }

        const productURL = getProductURL(productName, imageName);

        currentProductURL = productURL;

        poster.src = imageName;
        poster.alt = productName;

        resultBox.innerHTML = `
            <p><strong>Product Link Ready!</strong></p>
            <input type="text" id="generatedLink" readonly>
            <button id="copyGeneratedLink">COPY LINK</button>
            <button id="openGeneratedLink">PREVIEW PRODUCT</button>
        `;

        document.getElementById("generatedLink").value = productURL;

        document.getElementById("copyGeneratedLink")
            .addEventListener("click", async function () {
                try {
                    await navigator.clipboard.writeText(productURL);
                    alert("Product link copied!");
                } catch (error) {
                    alert("Please copy the link manually.");
                }
            });

        document.getElementById("openGeneratedLink")
            .addEventListener("click", function () {
                window.open(productURL, "_blank");
            });

    });

    // LOAD PRODUCT FROM URL

    const params = new URLSearchParams(window.location.search);

    const urlProductName = params.get("name");
    const urlImageName = params.get("image");

    if (urlProductName) {
        productNameInput.value = urlProductName;
    }

    if (urlImageName) {
        imageNameInput.value = urlImageName;
    }

    if (urlProductName && urlImageName) {
        poster.src = urlImageName;
        poster.alt = urlProductName;
    }

    // SHOP NOW

    document.querySelector(".shop-btn").href = shopURL;

    // WHATSAPP SHARE

    const whatsappButton = document.getElementById("whatsappShare");

    if (whatsappButton) {
        whatsappButton.addEventListener("click", function () {
            const message =
                "🪔 JYOTI GRUH UDHYOG - RAJKOT\n\n" +
                "Premium " + (urlProductName || productNameInput.value || "Products") +
                "\nPremium Quality • Premium Taste\n\n" +
                "🛒 SHOP NOW 👇\n" + shopURL +
                "\n\nView Product:\n" + currentProductURL +
                "\n📞 9712149344";

            window.open(
                "https://wa.me/?text=" + encodeURIComponent(message),
                "_blank"
            );
        });
    }

    // FACEBOOK SHARE

    const facebookButton = document.getElementById("facebookShare");

    if (facebookButton) {
        facebookButton.addEventListener("click", function () {
            window.open(
                "https://www.facebook.com/sharer/sharer.php?u=" +
                encodeURIComponent(currentProductURL),
                "_blank"
            );
        });
    }

    // COPY LINK

    const copyButton = document.getElementById("copyLink");

    if (copyButton) {
        copyButton.addEventListener("click", async function () {
            try {
                await navigator.clipboard.writeText(currentProductURL);
                alert("Product link copied!");
            } catch (error) {
                alert("Please copy the URL from browser.");
            }
        });
    }

    // DOWNLOAD PHOTO

    const downloadButton = document.getElementById("downloadPhoto");

    if (downloadButton) {
        downloadButton.addEventListener("click", function () {
            const link = document.createElement("a");
            link.href = poster.src;
            link.download = "jyoti-product.webp";
            link.click();
        });
    }

    // SHARE POSTER

    const shareButton = document.getElementById("sharePhoto");

    if (shareButton) {
        shareButton.addEventListener("click", async function () {
            try {
                const response = await fetch(poster.src);
                const blob = await response.blob();
                const file = new File([blob], "jyoti-product.webp", {
                    type: blob.type
                });

                if (navigator.canShare && navigator.canShare({ files: [file] })) {
                    await navigator.share({
                        files: [file],
                        title: "Jyoti Gruh Udhyog",
                        text: "Premium Quality • Premium Taste"
                    });
                } else {
                    alert("Photo sharing is not supported on this device.");
                }
            } catch (error) {
                alert("Unable to share photo.");
            }
        });
    }

    // INSTAGRAM SHARE

    const instagramButton = document.getElementById("instagramShare");

    if (instagramButton) {
        instagramButton.addEventListener("click", function () {
            window.open("https://www.instagram.com/", "_blank");
        });
    }

});
