// Get the search form and the city name on the page.
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const cityName = document.querySelector(".city-name");

// Run this code when the user submits the search form.
searchForm.addEventListener("submit", function (event) {
  // Stop the form from refreshing the page.
  event.preventDefault();

  // Read the city name and remove extra spaces.
  const city = cityInput.value.trim();

  // Do not continue if the input is empty.
  if (city === "") {
    alert("Please enter a city name.");
    return;
  }

  // Demo only: update the city heading.
  // Later, you can replace this with a real weather API.
  cityName.textContent = city;

  // Clear the search box.
  cityInput.value = "";
});
