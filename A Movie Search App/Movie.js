const searchBtn = document.querySelector("#search-btn");
const movieInput = document.querySelector("#movie-name");

const moviePoster = document.querySelector("#movie-poster");
const movieTitle = document.querySelector("#movie-title");
const movieRating = document.querySelector("#movie-rating");

const moviePlot = document.querySelector("#movie-plot");
const movieCast = document.querySelector("#movie-cast");

searchBtn.addEventListener("click", () => {

    const movieName = movieInput.value.trim();

    if (movieName === "") {
        alert("Please enter a movie name");
        return;
    } 

    getMovie(movieName);

});

async function getMovie(movieName) {

    const API_KEY = "ec1d8ea9";

    const url = `https://www.omdbapi.com/?t=${movieName}&apikey=${API_KEY}`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        if (data.Response === "False") {
            alert("Movie Not Found");
            return;
        }

        moviePoster.src = data.Poster;
        movieTitle.textContent = data.Title;
        movieRating.textContent = data.imdbRating;
        moviePlot.textContent = data.Plot;
        movieCast.textContent = data.Actors;

        console.log(data);

    } catch (error) {

        console.log(error);
        alert("Something went wrong!");

    }
}