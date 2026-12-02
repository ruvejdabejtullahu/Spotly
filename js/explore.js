var currentPage = 1;
var itemsPerPage = 6;

window.addEventListener("DOMContentLoaded", function () {

  // Lexo kërkimin që vjen nga Home Page
  var urlParams = new URLSearchParams(window.location.search);
  var searchFromHome = urlParams.get("search") || "";

  // Vendose tekstin në Search Input
  var searchInput = document.getElementById("searchInput");

  searchInput.value = searchFromHome;

  // Aktivizo filtrimin automatik
  applyFilters();

  // Kërkim automatik gjatë shkrimit
  searchInput.addEventListener("input", function () {
    currentPage = 1;
    applyFilters();
  });

});

function updateTags() {
  var checkboxes = document.querySelectorAll(".cat-check");
  var tagsWrapper = document.getElementById("activeTags");
  tagsWrapper.innerHTML = "";

  for (var i = 0; i < checkboxes.length; i++) {
    if (checkboxes[i].checked) {
      var catName = checkboxes[i].value;
      var tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = catName + " ×";
      tag.setAttribute("onclick", "removeCategory('" + catName + "')");
      tagsWrapper.appendChild(tag);
    }
  }
}

function removeCategory(categoryName) {
  var checkboxes = document.querySelectorAll(".cat-check");
  for (var i = 0; i < checkboxes.length; i++) {
    if (checkboxes[i].value === categoryName) {
      checkboxes[i].checked = false;
    }
  }
  currentPage = 1;
  applyFilters();
}

function applyFilters() {
  var searchText = document.getElementById("searchInput").value.toLowerCase();
  var checkboxes = document.querySelectorAll(".cat-check");
  var allCards = document.querySelectorAll(".card");

  var selectedCategories = [];
  for (var i = 0; i < checkboxes.length; i++) {
    if (checkboxes[i].checked) {
      selectedCategories.push(checkboxes[i].value);
    }
  }

  // Gjej kartat që përputhen me filtrin dhe kërkimin
  var matchingCards = [];
  for (var j = 0; j < allCards.length; j++) {
    var card = allCards[j];
    var cardCategory = card.getAttribute("data-category");
    var cardText = (
  card.innerText + " " +
  card.getAttribute("data-category") + " " +
  card.querySelector("img").alt
  ).toLowerCase();

    var matchesSearch = cardText.indexOf(searchText) !== -1;
    var matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.indexOf(cardCategory) !== -1;

    if (matchesSearch && matchesCategory) {
      matchingCards.push(card);
    }
    card.style.display = "none";
  }

  // Llogarit faqet dhe shfaq vetëm 6 karta për faqen aktuale
  var totalFound = matchingCards.length;
  var totalPages = Math.ceil(totalFound / itemsPerPage);
  if (totalPages === 0) totalPages = 1;
  if (currentPage > totalPages) currentPage = 1;

  var startIndex = (currentPage - 1) * itemsPerPage;
  var endIndex = startIndex + itemsPerPage;

  for (var k = startIndex; k < endIndex && k < totalFound; k++) {
    matchingCards[k].style.display = "flex";
  }

  // Përditëso tekstet
  document.getElementById("countText").textContent =
    totalFound + " Businesses Found";

  if (totalFound === 0) {
    document.getElementById("showingText").textContent = "Showing 0 of 0";
  } else {
    var firstItem = startIndex + 1;
    var lastItem = Math.min(endIndex, totalFound);
    document.getElementById("showingText").textContent =
      "Showing " + firstItem + "–" + lastItem + " of " + totalFound;
  }

  updatePaginationButtons(totalPages);
  updateTags();
}

function updatePaginationButtons(totalPages) {
  var pageButtons = document.querySelectorAll(".page-btn");
  for (var i = 0; i < pageButtons.length; i++) {
    var pageNum = i + 1;
    if (pageNum <= totalPages) {
      pageButtons[i].style.display = "inline-block";
    } else {
      pageButtons[i].style.display = "none";
    }

    if (pageNum === currentPage) {
      pageButtons[i].classList.add("active-page");
    } else {
      pageButtons[i].classList.remove("active-page");
    }
  }
}

function setPage(pageNumber) {
  currentPage = pageNumber;
  applyFilters();
}

function changePage(direction) {
  var pageButtons = document.querySelectorAll(".page-btn");
  var visiblePages = 0;
  for (var i = 0; i < pageButtons.length; i++) {
    if (pageButtons[i].style.display !== "none") {
      visiblePages++;
    }
  }

  if (direction === "next" && currentPage < visiblePages) {
    currentPage++;
  } else if (direction === "prev" && currentPage > 1) {
    currentPage--;
  }
  applyFilters();
}

function clearFilters() {
  document.getElementById("searchInput").value = "";
  var checkboxes = document.querySelectorAll(".cat-check");
  for (var i = 0; i < checkboxes.length; i++) {
    checkboxes[i].checked = false;
  }
  currentPage = 1;
  applyFilters();
}