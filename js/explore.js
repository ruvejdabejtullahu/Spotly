
// Business Data

const businesses = [

    {
        name: "Soma Book Station",
        category: "Restaurants & Cafés",
        image: "Soma.png",
        description: "A cozy place for coffee, books and a creative atmosphere."
    },

    {
        name: "Kumo",
        category: "Restaurants & Cafés",
        image: "kumo.png",
        description: "A modern coffee and matcha spot in Prishtina."
    },

    {
        name: "SALT",
        category: "Restaurants & Cafés",
        image: "salt.png",
        description: "A contemporary restaurant with an elegant dining atmosphere."
    },

    {
        name: "Sonder",
        category: "Restaurants & Cafés",
        image: "sonder.png",
        description: "A welcoming café with a charming atmosphere."
    },

    {
        name: "Prishtina Mall",
        category: "Shopping",
        image: "prishtina-mall.png",
        description: "A shopping and entertainment destination for all ages."
    },

    {
        name: "Albi Mall",
        category: "Shopping",
        image: "albimall.jpg",
        description: "A shopping center offering fashion, dining and entertainment."
    },

    {
        name: "Royal Mall",
        category: "Shopping",
        image: "royal-mall.png",
        description: "A shopping destination with a variety of stores."
    },

    {
        name: "Comodita Home",
        category: "Shopping",
        image: "Comodita.png",
        description: "Home furnishings and products for everyday comfort."
    },

    {
        name: "Dukagjini Bookstore",
        category: "Shopping",
        image: "dukagjini.jpg",
        description: "A bookstore offering literature and educational books."
    },

    {
        name: "Neptun",
        category: "Technology",
        image: "neptun.png",
        description: "Electronics, home appliances and technology products."
    },

    {
        name: "Aztech",
        category: "Technology",
        image: "aztech.png",
        description: "A retailer offering electronics and digital accessories."
    },

    {
        name: "Gjirafa50",
        category: "Technology",
        image: "gjirafa50.png",
        description: "Computers, electronics and technology accessories."
    },

    {
        name: "Swiss Diamond Hotel",
        category: "Hotels",
        image: "swiss diamond hotel.jpg",
        description: "An elegant hotel in the center of Prishtina."
    },

    {
        name: "Emerald Hotel",
        category: "Hotels",
        image: "emerald.png",
        description: "A hotel offering accommodation, dining and leisure facilities."
    },

    {
        name: "Hotel Sirius",
        category: "Hotels",
        image: "sirius.png",
        description: "A contemporary hotel located in Prishtina."
    },

    {
        name: "Five Star Fitness",
        category: "Fitness",
        image: "fitness.jpg",
        description: "A fitness center for exercise and an active lifestyle."
    },

    {
        name: "Flex Gym",
        category: "Fitness",
        image: "flexgym.png",
        description: "A modern gym with strength and fitness equipment."
    },

    {
        name: "Seven Gym",
        category: "Fitness",
        image: "seven-gym.png",
        description: "A fitness facility with dedicated training spaces."
    },

    {
        name: "RINU",
        category: "Beauty & Care",
        image: "rinu.png",
        description: "A beauty and wellness studio focused on personal care."
    },

    {
        name: "FRK Beauty Studio",
        category: "Beauty & Care",
        image: "frk.png",
        description: "A beauty studio offering skincare and beauty treatments."
    },

    {
        name: "L'Esthétique",
        category: "Beauty & Care",
        image: "lasthetica.png",
        description: "A contemporary beauty studio for hair and skincare."
    }

];


// HTML Elements

const businessCards = document.getElementById("businessCards");
const searchInput = document.getElementById("searchInput");
const searchForm = document.getElementById("searchForm");
const applyFilters = document.getElementById("applyFilters");
const clearFilters = document.getElementById("clearFilters");
const resultsCount = document.getElementById("resultsCount");
const sortSelect = document.getElementById("sortSelect");
const pagination = document.getElementById("pagination");

const checkboxes = document.querySelectorAll(
    '.filter-list input[type="checkbox"]'
);


// Variables

let filteredBusinesses = businesses.slice();

let selectedCategories = [];

let currentPage = 1;

const itemsPerPage = 9;


// Display Business Cards

function displayBusinesses() {

    businessCards.innerHTML = "";

    let start = (currentPage - 1) * itemsPerPage;

    let end = start + itemsPerPage;

    if (end > filteredBusinesses.length) {

        end = filteredBusinesses.length;

    }

    if (filteredBusinesses.length === 0) {

        businessCards.innerHTML =
            '<p class="no-results">No businesses found. Try another search.</p>';

        resultsCount.textContent = "0 businesses found";

    } else {

        for (let i = start; i < end; i++) {

            let business = filteredBusinesses[i];

            let mapsLink =
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(business.name + " Prishtina Kosovo");

            businessCards.innerHTML += `

                <article class="card">

                    <img src="../images/${business.image}"
                         alt="${business.name}">

                    <div class="card-body">

                        <span class="category">
                            ${business.category}
                        </span>

                        <h3>${business.name}</h3>

                        <p class="location">

                            <i class="fa-solid fa-location-dot"></i>

                            Prishtina area, Kosovo

                        </p>

                        <p class="description">
                            ${business.description}
                        </p>

                        <a href="${mapsLink}"
                           target="_blank"
                           rel="noopener noreferrer"
                           class="btn-details">

                            View Location

                            <i class="fa-solid fa-arrow-right"></i>

                        </a>

                    </div>

                </article>

            `;

        }

        resultsCount.textContent =
            "Showing " + (start + 1) + "-" + end +
            " of " + filteredBusinesses.length + " businesses";

    }

    displayPagination();

}


// Search and Filter Businesses

function filterBusinesses() {

    let searchText = searchInput.value.toLowerCase().trim();

    filteredBusinesses = [];

    for (let i = 0; i < businesses.length; i++) {

        let business = businesses[i];

        let matchesSearch =
            business.name.toLowerCase().includes(searchText) ||
            business.category.toLowerCase().includes(searchText);

        let matchesCategory =
            selectedCategories.length === 0 ||
            selectedCategories.includes(business.category);

        if (matchesSearch && matchesCategory) {

            filteredBusinesses.push(business);

        }

    }

    sortBusinesses();

    currentPage = 1;

    displayBusinesses();

}


// Search Button

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    filterBusinesses();

});


// Search While Typing

searchInput.addEventListener("input", function() {

    filterBusinesses();

});


// Apply Filters

applyFilters.addEventListener("click", function() {

    selectedCategories = [];

    for (let i = 0; i < checkboxes.length; i++) {

        if (checkboxes[i].checked) {

            selectedCategories.push(checkboxes[i].value);

        }

    }

    filterBusinesses();

});


// Clear Filters

clearFilters.addEventListener("click", function() {

    for (let i = 0; i < checkboxes.length; i++) {

        checkboxes[i].checked = false;

    }

    selectedCategories = [];

    searchInput.value = "";

    sortSelect.value = "default";

    filterBusinesses();

});


// Sort Businesses

function sortBusinesses() {

    if (sortSelect.value === "az") {

        filteredBusinesses.sort(function(a, b) {

            return a.name.localeCompare(b.name);

        });

    } else if (sortSelect.value === "za") {

        filteredBusinesses.sort(function(a, b) {

            return b.name.localeCompare(a.name);

        });

    }

}


sortSelect.addEventListener("change", function() {

    filterBusinesses();

});


// Pagination

function displayPagination() {

    pagination.innerHTML = "";

    let totalPages = Math.ceil(
        filteredBusinesses.length / itemsPerPage
    );

    if (totalPages <= 1) {

        return;

    }

    for (let i = 1; i <= totalPages; i++) {

        let button = document.createElement("button");

        button.textContent = i;

        if (i === currentPage) {

            button.classList.add("active-page");

        }

        button.addEventListener("click", function() {

            currentPage = i;

            displayBusinesses();

            searchForm.scrollIntoView({
                behavior: "smooth"
            });

        });

        pagination.appendChild(button);

    }

}


// Mobile Navigation

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("show");

    const icon = menuToggle.querySelector("i");

    if (navLinks.classList.contains("show")) {

        icon.classList.replace("fa-bars", "fa-xmark");

    } else {

        icon.classList.replace("fa-xmark", "fa-bars");

    }

});


// Close Menu When Clicking a Link

const menuLinks = document.querySelectorAll(".nav-links a");

menuLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show");

        const icon = menuToggle.querySelector("i");

        icon.classList.replace("fa-xmark", "fa-bars");

    });

});


// Close Menu When Clicking Outside

document.addEventListener("click", function(event) {

    if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        navLinks.classList.remove("show");

        const icon = menuToggle.querySelector("i");

        icon.classList.replace("fa-xmark", "fa-bars");

    }

});


// Display Businesses When Page Loads

displayBusinesses();
