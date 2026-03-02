// fetch categories
fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
    .then(res => res.json())
    .then(data => {
        displayCategories(data.categories);
    });

// diplay categories


fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
    .then(res => res.json())
    .then(data => {
        displayCategories(data.categories);
    });

// display categories

function displayCategories(categories) {
    let container = document.getElementById("categories");

    container.innerHTML = "";

    categories.forEach(category => {
        container.innerHTML += `
    <div class="category-card" data-id="${category.strCategory}">
    <img src = "${category.strCategoryThumb}" width="150">
    <h3>${category.strCategory}</h3>
    </div> 
    `;
    });
}

// Get category by id

document.getElementById('categories')
    .addEventListener("click", function (e) {
        let card = e.target.closest(".category-card");

        if (!card) return;
        let categoryName = card.getAttribute("data-id");
        console.log("clicked Category:", categoryName);
        loadMealsByCategory(categoryName)
    })

// loadmeals by category

function loadMealsByCategory(category) {
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
        .then(res => res.json())
        .then(data => {
            displayMeals(data.meals);
        });
}

//display Meals

function displayMeals(meals) {
    let container = document.getElementById("meals");
    container.innerHTML = "";
    meals.forEach(meal => {
        container.innerHTML += `
        <div class="meal-card">
        <img src ="${meal.strMealThumb}" width="150">
        <p>${meal.strMeal}</p>
        </div>
        `
    })
}