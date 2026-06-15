const searchInput = document.querySelector(".search-input");
const searchBtn = document.querySelector(".search-btn");
const recipeCards = document.querySelector(".recipe-cards");

searchBtn.addEventListener("click", () => {

    const foodName = searchInput.value.trim();

    if (foodName === "") {
        alert("Please enter a food name");
        return;
    }

    getFood(foodName);

});

async function getFood(foodName) {

    const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${foodName}`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (!data.meals) {
            recipeCards.innerHTML = "<h2>No Recipe Found</h2>";
            return;
        }

        recipeCards.innerHTML = "";

        data.meals.forEach((meal) => {

            const card = `
                <div class="recipe-card">
                    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                    <h3>${meal.strMeal}</h3>
                    <button>View Recipe</button>
                </div>
            `;

            recipeCards.innerHTML += card;
        });

    } catch (error) {

        console.log(error);
        alert("Something went wrong!");

    }
}