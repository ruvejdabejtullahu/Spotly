
// Business Data

const businesses = [

    // Restaurants and Cafés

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
        description: "A modern coffee and matcha spot with a unique atmosphere."
    },

    {
        name: "SALT",
        category: "Restaurants & Cafés",
        image: "salt.jpg",
        description: "A contemporary restaurant with an elegant dining atmosphere."
    },

    {
        name: "Sonder",
        category: "Restaurants & Cafés",
        image: "sonder.png",
        description: "A welcoming café with a charming atmosphere."
    },


    // Shopping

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


    // Technology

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


    // Hotels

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


    // Fitness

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


    // Beauty and Care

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


// Display Businesses

function displayBusinesses() {

    businessCards.innerHTML = "";

    let start = (currentPage - 1) * itemsPerPage;

    let end = start + itemsPerPage;

    if (end > filteredBusinesses.length) {

        end = filteredBusinesses.length;

    }


    // Check if there are any results

    if (filteredBusinesses.length === 0) {

        businessCards.innerHTML = `
            <p class="no-results">
                No businesses found. Try another search.
            </p>
        `;

        resultsCount.textContent = "0 businesses found";

        displayPagination();

        return;

    }


    // Create business cards

    for (let i = start; i < end; i++) {

        let business = filteredBusinesses[i];

        let mapsLink =
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(
                business.name + " Prishtina Kosovo"
            );

        businessCards.innerHTML += `

            <article class="card">

                <img src="../images/${business.image}"
                     alt="${business.name}"
                     loading="lazy">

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


    // Display number of results

    resultsCount.textContent =
        "Showing " + (start + 1) + "-" + end +
        " of " + filteredBusinesses.length + " businesses";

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
            business.category.toLowerCase().includes(searchText) ||
            business.description.toLowerCase().includes(searchText);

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


// Sorting Event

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

        button.type = "button";

        button.textContent = i;

        button.setAttribute("aria-label", "Page " + i);

        if (i === currentPage) {

            button.classList.add("active-page");

            button.setAttribute("aria-current", "page");

        }

        button.addEventListener("click", function() {

            currentPage = i;

            displayBusinesses();

            searchForm.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

        pagination.appendChild(button);

    }

}


// Display Businesses When Page Loads

displayBusinesses();
