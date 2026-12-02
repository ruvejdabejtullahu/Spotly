// Hero Slider

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentSlide = 0;

function showSlide(index) {

    if (index >= slides.length) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = index;
    }

    for (let i = 0; i < slides.length; i++) {

        slides[i].classList.remove("active");
        dots[i].classList.remove("active");

        dots[i].setAttribute("aria-pressed", "false");

    }

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");

    dots[currentSlide].setAttribute("aria-pressed", "true");

}

nextBtn.addEventListener("click", function () {
    showSlide(currentSlide + 1);
});

prevBtn.addEventListener("click", function () {
    showSlide(currentSlide - 1);
});

for (let i = 0; i < dots.length; i++) {

    dots[i].addEventListener("click", function () {
        showSlide(i);
    });

}

setInterval(function () {
    showSlide(currentSlide + 1);
}, 5000);


// Featured Businesses

const viewAllBtn = document.getElementById("viewAllBtn");

const hiddenBusinesses =
    document.querySelectorAll(".hidden-business");

let showAll = false;

viewAllBtn.addEventListener("click", function () {

    showAll = !showAll;

    for (let i = 0; i < hiddenBusinesses.length; i++) {

        if (showAll) {
            hiddenBusinesses[i].style.display = "flex";
        } else {
            hiddenBusinesses[i].style.display = "none";
        }

    }

    viewAllBtn.setAttribute("aria-expanded", showAll);

    if (showAll) {

        viewAllBtn.innerHTML =
            'Show Less <i class="fa-solid fa-chevron-up"></i>';

    } else {

        viewAllBtn.innerHTML =
            'View All <i class="fa-solid fa-arrow-right"></i>';

    }

});