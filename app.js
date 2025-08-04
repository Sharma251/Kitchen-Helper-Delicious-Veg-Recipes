const RECIPES = [
  {
    name: "Paneer Tikka",
    category: "North Indian",
    image: "image/paneertikka.jpg",
    ingredients: [
      { name: "paneer", qty: 100, unit: "g" },
      { name: "yogurt", qty: 50, unit: "g" },
      { name: "bell pepper", qty: 0.5, unit: "pcs" },
      { name: "onion", qty: 0.5, unit: "pcs" },
      { name: "spices", qty: 1, unit: "tbsp" },
      { name: "lemon", qty: 0.5, unit: "pcs" },
      { name: "oil", qty: 1, unit: "tbsp" },
    ],
    steps: [
      "Cut paneer and vegetables into cubes.",
      "Mix yogurt, spices, and lemon juice to make marinade.",
      "Marinate paneer and vegetables for at least 1 hour.",
      "Skewer the paneer and vegetables alternately.",
      "Grill or bake until golden brown and cooked through.",
      "Serve hot with green chutney.",
    ],
  },
  {
    name: "Vegetable Biryani",
    category: "Biryani/Pulao",
    image: "image/biryani.jpg",
    ingredients: [
      { name: "basmati rice", qty: 100, unit: "g" },
      { name: "mixed vegetables", qty: 150, unit: "g" },
      { name: "yogurt", qty: 50, unit: "g" },
      { name: "tomato", qty: 1, unit: "pcs" },
      { name: "spices", qty: 1, unit: "tbsp" },
      { name: "ghee", qty: 1, unit: "tbsp" },
    ],
    steps: [
      "Wash and soak basmati rice for 30 minutes.",
      "Heat ghee and sauté mixed vegetables until tender.",
      "Add spices and tomato, cook until fragrant.",
      "Add yogurt and mix well.",
      "Layer half cooked rice and vegetable mixture in a pot.",
      "Cook on low heat (dum) for 20 minutes sealed tightly.",
      "Fluff the biryani and serve hot with raita.",
    ],
  },
  {
    name: "Chole (Chickpea Curry)",
    category: "North Indian",
    image: "image/chole.jpg",
    ingredients: [
      { name: "chickpeas", qty: 100, unit: "g" },
      { name: "onion", qty: 1, unit: "pcs" },
      { name: "tomato", qty: 1, unit: "pcs" },
      { name: "ginger", qty: 1, unit: "inch" },
      { name: "garlic", qty: 3, unit: "cloves" },
      { name: "spices", qty: 1, unit: "tbsp" },
      { name: "oil", qty: 2, unit: "tbsp" },
    ],
    steps: [
      "Soak and boil chickpeas until tender.",
      "Heat oil and sauté chopped onions, garlic, and ginger.",
      "Add tomatoes and spices, cook until oil separates.",
      "Add boiled chickpeas and simmer with water for 15 minutes.",
      "Serve hot with bhature or rice.",
    ],
  },
  {
    name: "Aloo Gobi",
    category: "North Indian",
    image: "image/aloogobi.jpg",
    ingredients: [
      { name: "potato", qty: 2, unit: "pcs" },
      { name: "cauliflower", qty: 1, unit: "small" },
      { name: "tomato", qty: 1, unit: "pcs" },
      { name: "onion", qty: 1, unit: "pcs" },
      { name: "ginger", qty: 1, unit: "inch" },
      { name: "spices", qty: 1, unit: "tbsp" },
      { name: "oil", qty: 2, unit: "tbsp" },
    ],
    steps: [
      "Chop potatoes and cauliflower into bite-sized pieces.",
      "Heat oil and sauté onions and ginger until golden.",
      "Add spices and tomatoes, cook until soft.",
      "Add potatoes and cauliflower, cover and cook until tender.",
      "Serve hot with roti or rice.",
    ],
  },
  {
    name: "Dal Tadka",
    category: "North Indian",
    image: "image/dal.jpg",
    ingredients: [
      { name: "lentils", qty: 100, unit: "g" },
      { name: "tomato", qty: 1, unit: "pcs" },
      { name: "onion", qty: 1, unit: "pcs" },
      { name: "garlic", qty: 3, unit: "cloves" },
      { name: "cumin", qty: 1, unit: "tsp" },
      { name: "spices", qty: 1, unit: "tbsp" },
      { name: "ghee", qty: 1, unit: "tbsp" }
    ],
    steps: [
      "Wash and boil lentils until soft.",
      "Heat ghee; sauté cumin seeds, chopped onion, garlic, and tomato.",
      "Add cooked lentils and spices; simmer for 5 mins.",
      "Temper with more ghee and mustard seeds if desired.",
      "Serve with rice or roti."
    ]
  },
   {
    name: "Palak Paneer",
    category: "North Indian",
    image: "image/palakpaneer.jpg",
    ingredients: [
      { name: "spinach", qty: 200, unit: "g" },
      { name: "paneer", qty: 200, unit: "g" },
      { name: "onion", qty: 1, unit: "pcs" },
      { name: "tomato", qty: 1, unit: "pcs" },
      { name: "ginger", qty: 1, unit: "inch" },
      { name: "cream", qty: 50, unit: "ml" },
      { name: "oil", qty: 2, unit: "tbsp" }
    ],
    steps: [
      "Blanch spinach and blend into a smooth puree.",
      "Heat oil; sauté onions, ginger, chopped tomato.",
      "Add spinach puree, cook for 5 minutes.",
      "Add paneer cubes and cream; simmer 10 minutes.",
      "Serve garnished with a swirl of cream."
    ]
  },
  {
    name: "Veg Pulao",
    category: "Biryani/Pulao",
    image: "image/pulao.jpg",
    ingredients: [
      { name: "basmati rice", qty: 100, unit: "g" },
      { name: "mixed vegetables", qty: 150, unit: "g" },
      { name: "peas", qty: 50, unit: "g" },
      { name: "spices", qty: 1, unit: "tbsp" },
      { name: "ghee", qty: 1, unit: "tbsp" }
    ],
    steps: [
      "Rinse basmati rice; soak 30 mins and drain.",
      "Heat ghee; sauté mixed vegetables and spices.",
      "Add rice and water; cook covered till rice and vegetables are tender.",
      "Garnish with fried onions or nuts if desired.",
      "Serve hot."
    ]
  },
  {
    name: "Bada Pav",
    category: "Street Food",
    image: "image/bdapaw.jpg",
    ingredients: [
      { name: "potato", qty: 2, unit: "pcs" },
      { name: "gram flour", qty: 100, unit: "g" },
      { name: "spices", qty: 1, unit: "tbsp" },
      { name: "tamarind", qty: 2, unit: "tbsp" },
      { name: "cilantro", qty: 10, unit: "g" },
      { name: "pav bread", qty: 4, unit: "pcs" },
      { name: "oil", qty: 50, unit: "ml" }
    ],
    steps: [
      "Boil potatoes and mash.",
      "Mix gram flour with water to make batter; add spices.",
      "Coat mashed potatoes with batter and deep fry to make 'bada.'",
      "Serve on pav bread with tamarind chutney and chopped cilantro."
    ]
  },
  {
    name: "Poha",
    category: "Brunch",
    image: "image/poha.jpg",
    ingredients: [
      { name: "flattened rice", qty: 100, unit: "g" },
      { name: "mustard seeds", qty: 1, unit: "tsp" },
      { name: "peanuts", qty: 50, unit: "g" },
      { name: "onion", qty: 1, unit: "pcs" },
      { name: "green chili", qty: 1, unit: "pcs" },
      { name: "curry leaves", qty: 5, unit: "pcs" },
      { name: "lemon", qty: 1, unit: "pcs" }
    ],
    steps: [
      "Rinse flattened rice and drain.",
      "Heat oil; sauté mustard seeds, onions, green chili, peanuts, and curry leaves.",
      "Add soaked poha, salt, and lemon juice; mix gently.",
      "Cook for 3 minutes and garnish with fresh coriander.",
      "Serve warm."
    ]
  },
   {
    name: "Pav Bhaji",
    category: "Street Food",
    image: "image/pavbhaji.jpg",
    ingredients: [
      { name: "potato", qty: 2, unit: "pcs" },
      { name: "tomato", qty: 2, unit: "pcs" },
      { name: "peas", qty: 50, unit: "g" },
      { name: "capsicum", qty: 1, unit: "pcs" },
      { name: "onion", qty: 1, unit: "pcs" },
      { name: "pav bread", qty: 4, unit: "pcs" },
      { name: "spices", qty: 1, unit: "tbsp" },
      { name: "butter", qty: 2, unit: "tbsp" }
    ],
    steps: [
      "Boil potatoes, peas, capsicum, and tomatoes; mash coarsely.",
      "Heat butter; sauté chopped onion and spices.",
      "Add mashed vegetables; cook and mash again until blended.",
      "Serve hot with buttered pav bread."
    ]
  }
  // Add more recipes with their own steps here
];

const categories = ["All", ...new Set(RECIPES.map((r) => r.category))];

const categoryBar = document.getElementById("category-bar");
const dishGrid = document.getElementById("dish-grid");
const cookMode = document.getElementById("cook-mode");
const dishTitle = document.getElementById("dish-title");
const dishImg = document.getElementById("dish-img");
const ingredientList = document.getElementById("ingredient-list");
const servingCount = document.getElementById("serving-count");
const backBtn = document.getElementById("back-btn");
const searchBox = document.getElementById("search-box");
const toggleModeBtn = document.getElementById("toggle-mode-btn");
const stepsList = document.getElementById("steps-list");

let currentCategory = "All";
let filteredRecipes = RECIPES;
let currentRecipe = null;

const categoryImages = {
  All: "image/all.jpg",
  "North Indian": "image/northindian.jpg",
  "Biryani/Pulao": "image/pulao.jpg",
  "Street Food": "image/bdapaw.jpg",
  Brunch: "image/brunch.jpg",
  Chinese: "image/chinese.jpg",
  Burger: "image/burger.jpg",
  Dosa: "image/dosa.jpg",
  // Add more if needed
};

toggleModeBtn.addEventListener("click", () => {
  if (document.body.classList.contains("light-mode")) {
    document.body.classList.replace("light-mode", "dark-mode");
    toggleModeBtn.textContent = "Switch to Light Mode";
  } else {
    document.body.classList.replace("dark-mode", "light-mode");
    toggleModeBtn.textContent = "Switch to Dark Mode";
  }
});

document.body.classList.add("light-mode");

function renderCategoryBar() {
  categoryBar.innerHTML = "";
  categories.forEach((cat) => {
    const div = document.createElement("div");
    div.className = "category-item" + (cat === currentCategory ? " active" : "");
    const imgSrc = categoryImages[cat] || "image/default_cat.jpg";
    div.innerHTML = `<img src="${imgSrc}" alt="${cat}"><span>${cat}</span>`;
    div.onclick = () => {
      currentCategory = cat;
      applyFilters();
    };
    categoryBar.appendChild(div);
  });
}

searchBox.addEventListener("input", () => {
  applyFilters();
});

function filterRecipes(searchText, category) {
  searchText = searchText.toLowerCase().trim();
  return RECIPES.filter((r) => {
    const catMatch = category === "All" || r.category === category;
    const searchMatch = r.name.toLowerCase().includes(searchText);
    return catMatch && searchMatch;
  });
}

function applyFilters() {
  filteredRecipes = filterRecipes(searchBox.value, currentCategory);
  renderCategoryBar();
  renderDishGrid(filteredRecipes);
}

function renderDishGrid(recipes) {
  dishGrid.innerHTML = "";
  cookMode.style.display = "none";
  dishGrid.style.display = "flex";
  if (recipes.length === 0) {
    dishGrid.textContent = "No recipes found in this category.";
    return;
  }
  recipes.forEach((recipe) => {
    const card = document.createElement("div");
    card.className = "dish-card";
    card.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.name}">
        <h3>${recipe.name}</h3>
      `;
    const cookBtn = document.createElement("button");
    cookBtn.textContent = "COOK NOW";
    cookBtn.onclick = () => enterCookMode(recipe);
    card.appendChild(cookBtn);
    dishGrid.appendChild(card);
  });
}

function enterCookMode(recipe) {
  currentRecipe = recipe;
  dishGrid.style.display = "none";
  cookMode.style.display = "block";
  dishTitle.textContent = recipe.name;
  dishImg.src = recipe.image;
  dishImg.alt = recipe.name;
  servingCount.value = 2;
  renderIngredientList();
  renderRecipeSteps();
}

backBtn.onclick = () => {
  currentRecipe = null;
  cookMode.style.display = "none";
  dishGrid.style.display = "flex";
};

function renderIngredientList() {
  ingredientList.innerHTML = "";
  const servings = parseInt(servingCount.value);
  currentRecipe.ingredients.forEach((item) => {
    const li = document.createElement("li");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    li.appendChild(checkbox);
    li.appendChild(
      document.createTextNode(` ${item.name} (${item.qty * servings} ${item.unit})`)
    );
    ingredientList.appendChild(li);
  });
}

servingCount.oninput = () => {
  renderIngredientList();
  renderRecipeSteps(); // optional: if you want steps to adjust (usually not needed)
};

function renderRecipeSteps() {
  stepsList.innerHTML = "";
  if (currentRecipe.steps && currentRecipe.steps.length > 0) {
    currentRecipe.steps.forEach((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      stepsList.appendChild(li);
    });
  } else {
    stepsList.innerHTML = "<li>No preparation steps available.</li>";
  }
}

// Initial render
renderCategoryBar();
renderDishGrid(RECIPES);
