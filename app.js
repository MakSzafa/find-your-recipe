let recipes = [];
let visibleRecipes = [];
const selectedRecipes = new Set(JSON.parse(localStorage.getItem("ShoppingListIds")) || []);

fetch("recipes.json")
    .then((response) => response.json())
    .then((data) => {
        data.sort((a, b) => a.name.localeCompare(b.name, "pl"));
        recipes = data;
        visibleRecipes = data;
        render(recipes);
    });

document.getElementById("search").addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    visibleRecipes = recipes.filter((recipe) => recipe.name.toLowerCase().includes(query) || recipe.category.toLowerCase().includes(query));
    render(visibleRecipes);
});

function render(list) {
    const recipesContainer = document.getElementById("recipes");
    recipesContainer.innerHTML = "";

    list.forEach((recipe) => {
        recipesContainer.innerHTML += `
            <div class="card ${selectedRecipes.has(recipe.id) ? "selected" : ""}" onclick="toggleRecipe(${recipe.id})">
                <h3>${recipe.name}</h3>
                <div class="muted">${recipe.category}</div>
                ${recipe.url ? `<p><a href='${recipe.url}' target='_blank' onclick="event.stopPropagation()">Link do przepisu</a></p>` : "<p>Brak linku</p>"}
                <details onclick="event.stopPropagation()">
                    <summary>Rozwiń</summary>
                    <h4>Składniki:</h4>
                    <ul>${recipe.ingredients.map((i) => `<li>${i.name} - ${i.amount}</li>`).join("")}</ul>
                    <h4>Przygotowanie:</h4>
                    <ol>${recipe.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
                </details>
            </div>`;
        });
}

function sortRecipes(sortingMethod) {
    if (sortingMethod === "alphabetical") {
        visibleRecipes = [...recipes].sort((a, b) => a.name.localeCompare(b.name, "pl"));
        render(visibleRecipes);
    } else if (sortingMethod === "newsest") {
        visibleRecipes = [...recipes].sort((a, b) => b.id - a.id);
        render(visibleRecipes);
    }
}

function toggleRecipe(id) {
    if (selectedRecipes.has(id)) {
        selectedRecipes.delete(id);
    } else {
        selectedRecipes.add(id);
    }
    localStorage.setItem("ShoppingListIds", JSON.stringify([...selectedRecipes]));
    render(visibleRecipes);
}

function drawOne() {
    visibleRecipes = [recipes[Math.floor(Math.random() * recipes.length)]];
    render(visibleRecipes);
}

function drawThree() {
    visibleRecipes = [...recipes].sort(() => 0.5 - Math.random()).slice(0, 3); // trick to get random 3 unique recipes
    render(visibleRecipes);
}

function generateShoppingList() {
    visibleRecipes = [...recipes].filter((recipe) => selectedRecipes.has(recipe.id));
    localStorage.removeItem("ShoppingListIds");
    selectedRecipes.clear();
    render(visibleRecipes);

    const ingredientsMap = {};
    visibleRecipes.forEach((recipe) => {
        recipe.ingredients.forEach((i) => {
            ingredientsMap[i.name] = ingredientsMap[i.name] || [];
            ingredientsMap[i.name].push(i.amount);
        });
    });

    const shoppingListContainer = document.getElementById("shopping_list");
    shoppingListContainer.style.display = "block";
    shoppingListContainer.innerHTML =
        "<h2>🛒 Lista zakupów</h2>" +
        (Object.keys(ingredientsMap).length ? "<ul>" + 
        Object.entries(ingredientsMap).map(([k, v]) => `<li>${k} - ${v.join(" + ")}</li>`).join("") +
        "</ul>" : "<p>Wybierz przepisy.</p>");
}
