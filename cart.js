let itemsContainerE1 = document.getElementById("itemsContainer")
let allRecipes = []

async function getAllRecipes(){
    try{
        const res = await fetch('https://dummyjson.com/recipes')
        const data = await res.json()
        console.log(data)
        allRecipes = data.recipes 
        displayAllRecipes(data.recipes)

    }
    catch(err){
        console.log("something went wrong", err)
    }
}

getAllRecipes()

function displayCuisineType() {
    let cuisineMealE1 = document.getElementById("cuisineMeal").value
    let filtercuisine = allRecipes.filter(item => {
        return item.cuisine.toLowerCase() === cuisineMealE1.toLowerCase()
    })
    displayAllRecipes(filtercuisine)
}

async function getSpecifiedRecipe() {
    let userValueE1 = document.getElementById("userValue").value

    try {
        if(!userValueE1){
            alert("no items found!")
            return;
        }
        const res = await fetch(`https://dummyjson.com/recipes/search?q=${userValueE1}`)
        const data = await res.json()
        displayAllRecipes(data.recipes)

    }
    catch(err) {
        console.log("something went wrong", err)
    }
}

async function displayMealType() {
    let mealTypeE1 = document.getElementById("mealType").value

    try {
        if(!mealTypeE1) {
            alert("no items found")
            return;
        }
        const res = await fetch(`https://dummyjson.com/recipes/meal-type/${mealTypeE1}`)
        const data = await res.json()
        displayAllRecipes(data.recipes)
    }

    catch(err) {
        console.log("something went wrong", err)
    }
}

function displayAllRecipes(recipes) {
    itemsContainerE1.innerHTML = ""

    recipes.forEach(item => {

        itemsContainerE1.innerHTML += `

        <div class = "card">
        <h3>${item.name}</h3>
        <img src = ${item.image} class = "recipe-img"/>
        <p>cuisine Type : ${item.cuisine}</p>
        <p>rating : ⭐${item.rating}</p>
        <p>cooking Time : ${item.cookTimeMinutes}</p>
        <button onclick = "getSingleRecipe(${item.id})" class="btn-container">See Full Details</button>
        </div>
        `
        
    });
}

async function getSingleRecipe(id) {
    try {
        const res = await fetch(`https://dummyjson.com/recipes/${id}`)
        const data = await res.json()

        console.log(data)

        displaySingleRecipe(data)
    }
    catch(err) {
        console.log("something went wrong", err)
    }
}

function displaySingleRecipe(item) {
    itemsContainerE1.innerHTML = `
    <div class = "card-1">
    <div>
        <h3>${item.name}</h3>
        <img src = ${item.image} class = "recipe-img"/>
        <p>cuisine Type : ${item.cuisine}</p>
        <p>rating : ⭐${item.rating}</p>
        <p>cooking Time : ${item.cookTimeMinutes}</p>
        </div>
        <div>
        <h3>ingredients</h3>
        <ul>
        ${item.ingredients.map(ing =>{
           return `<li>${ing}</li>`
        }).join(" ")}
        </ul>
        <h3>instructions</h3>
        <ol>${item.instructions.map(ing => {
            return `<li>${ing}</li>`
        }).join(" ")}
            </ol>
            <button onclick = getAllRecipes() class = "btn-container">See All Recipies</button>
            </div>
        </div>
    `
}