// ===============================
// DOM Elements
// ===============================

const cityInput = document.querySelector("#city-input");
const searchButton = document.querySelector("#search-btn");
const locationButton = document.querySelector("#location-btn");

const themeButton = document.querySelector("#theme-btn");

const cityName = document.querySelector("#city-name");
const temperature = document.querySelector("#temp");
const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");
const description = document.querySelector("#description");
const weatherIcon = document.querySelector("#weather-icon");

const loading = document.querySelector("#loading");
const errorMessage = document.querySelector("#error-message");

const weatherCard = document.querySelector(".weather-card");

const recentList = document.querySelector("#recent-list");



// ===============================
// API KEY
// ===============================


const API_KEY = "b280c75668693d7f84270a8884f1b768";

// ===============================
// Search Weather
// ===============================

async function searchWeather(city = cityInput.value.trim()) {

    if (city === "") {

        errorMessage.textContent = "Please enter a city.";
        return;

    }

    loading.textContent = "⏳ Loading...";
    errorMessage.textContent = "";

    try {

        const url =
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);

        if (!response.ok) {

            loading.textContent = "";
            weatherCard.style.display = "none";

            errorMessage.textContent = "❌ City not found.";

            return;

        }

        const data = await response.json();

        displayWeather(data);

        saveRecentSearch(city);

        cityInput.value = "";

    }

    catch (error) {

        loading.textContent = "";

        weatherCard.style.display = "none";

        errorMessage.textContent = "Something went wrong.";

        console.log(error);

    }

}

// ===============================
// Display Weather
// ===============================

function displayWeather(data) {

    cityName.textContent = data.name;

    temperature.textContent = data.main.temp + " °C";

    humidity.textContent = data.main.humidity + " %";

    wind.textContent = data.wind.speed + " km/h";

    description.textContent = data.weather[0].description;

    const weatherMain = data.weather[0].main;

    if (weatherMain === "Clear") {

        document.body.style.background = "orange";

    }
    else if (weatherMain === "Clouds") {

        document.body.style.background = "gray";

    }
    else if (weatherMain === "Rain") {

        document.body.style.background = "blue";

    }
    else if (weatherMain === "Snow") {

        document.body.style.background = "yellow";

    }
    else {

        document.body.style.background = "pink";

    }

    // These lines must stay INSIDE the function
    weatherIcon.src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    weatherCard.style.display = "block";

    loading.textContent = "";

}

// ===============================
// Search Button
// ===============================

searchButton.addEventListener("click", function () {

    searchWeather();

});

// ===============================
// Enter Key
// ===============================

cityInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        searchWeather();

    }

});

// current location

async function getCurrentLocationWeather() {

    navigator.geolocation.getCurrentPosition(

        async function(position){

            // Step 1
            const latitude = position.coords.latitude;

            const longitude = position.coords.longitude;

            // Step 2
            const url =
               `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;

            // Step 3
            const response = await fetch(url);

            // Step 4
            const data = await response.json();

            // Step 5
            displayWeather(data);

        }

    );

}



locationButton.addEventListener("click", function () {
      getCurrentLocationWeather();

});


// ===============================
// Dark Mode
// ===============================

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeButton.textContent = "☀ Light Mode";

    }

    else {

        themeButton.textContent = "🌙 Dark Mode";

    }

});

// ===============================
// Save Recent Searches
// ===============================

function saveRecentSearch(city) {

    let cities =
        JSON.parse(localStorage.getItem("cities")) || [];

    city = city.toUpperCase();

    if (!cities.includes(city)) {

        cities.unshift(city);

    }

    if (cities.length > 5) {

        cities.pop();

    }

    localStorage.setItem("cities", JSON.stringify(cities));

    showRecentSearches();

}

// ===============================
// Show Recent Searches
// ===============================

function showRecentSearches() {

    recentList.innerHTML = "";

    const cities =
        JSON.parse(localStorage.getItem("cities")) || [];

    cities.forEach(function (city) {

        const li = document.createElement("li");

        li.textContent = city;

        li.addEventListener("click", function () {

            searchWeather(city);

        });

        recentList.appendChild(li);

    });

}

// ===============================
// Load Recent Searches
// ===============================

showRecentSearches();