
// About Page Image

document.addEventListener("DOMContentLoaded", function () {

    const aboutImage = document.querySelector(".about-hero-image img");

    if (!aboutImage) {
        return;
    }

    const imagePaths = [
        "../images/about.jpg",
        "../images/about.jpeg",
        "../images/about.png",
        "../images/about.webp"
    ];

    let currentImage = 0;

    function loadNextImage() {

        currentImage++;

        if (currentImage < imagePaths.length) {

            aboutImage.src = imagePaths[currentImage];

        } else {

            aboutImage.removeEventListener("error", loadNextImage);

            console.warn("About image could not be loaded.");

        }

    }

    aboutImage.addEventListener("error", loadNextImage);

    if (aboutImage.complete && aboutImage.naturalWidth === 0) {

        loadNextImage();

    }

});
