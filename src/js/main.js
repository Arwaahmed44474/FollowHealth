import GroupOfRecipes from "./ui/GroupOfRecipes.js";
import RecipesCat from "./ui/RecipesCat.js";
import RecipeDetails from "./ui/RecipeDetails.js";
import RecipeNutDetails from "./ui/recipeNutDetails.js";
import Product from "./ui/productScanner.js";
// import { plusMiunsServing } from './ui/foodLog.js'; 

const sectionsLinks = [...document.links];
const allRecipesSection = document.querySelector('#all-recipes-section');
const productsSection = document.querySelector('#products-section');
const foodlogSection = document.querySelector('#foodlog-section');
const searchFilterSection = document.querySelector('#search-filters-section');
const mealCategoriesSection = document.querySelector('#meal-categories-section');
const mealDetailsSection = document.querySelector('#meal-details');
const headerH1 = document.querySelector('#header h1');
const headerP = document.querySelector('#header p');

const headerMenuBtn = document.querySelector('#header-menu-btn');
const closeMenuBtn = document.querySelector('#sidebar-close-btn');
const sidebar = document.querySelector('#sidebar');
const sidebarOverlay = document.querySelector('#sidebar-overlay');

const AllRecipesBtn = document.querySelector('#AllRecipesBtn');
const recipeAreaBtns = document.querySelectorAll('#recipeAreaBtns button');

const recipesGridContainer = document.querySelector('#recipes-grid');
const searchInput = document.querySelector('#search-input');
const recipesCount = document.querySelector('#recipes-count');

const categoriesGrid = document.querySelector('#categories-grid')
const gridViewBtn = document.querySelector('#grid-view-btn');
const listViewBtn = document.querySelector('#list-view-btn');

const detailsElements = {
    img: document.querySelector('#meal-details img'),
    strCategory: document.querySelector('#strCategory'),
    strArea: document.querySelector('#strArea'),
    strTags: document.querySelector('#strTags'),
    strMeal: document.querySelector('#strMeal'),
    ingredientCount: document.querySelector('#ingredientCount'),
    ingredientGrid:document.querySelector('#ingredientGrid'),
    strInstructions: document.querySelector('#strInstructions'),
    iframeVedio: document.querySelector('#meal-details iframe'),
    vedioSection: document.querySelector('#videoSection'),
}
const nutDetailsElements = {
    NutritionFactsContainer: document.querySelector('#NutritionFacts'),
    servings: document.querySelector('#hero-servings'),
    calories: document.querySelector('#hero-calories'),
    logMealBtn: document.querySelector('#log-meal-btn'),
    logOverLayer: document.querySelector('#logOverlay'),
    LogCancelBtn : document.querySelector('#LogCancel'),
    logtoSectionBtn: document.querySelector('#logtoSection'),
    img: document.querySelector('#logOverlay img'),
    name: document.querySelector('#LogMealName'),
    logCalorie: document.querySelector('#log-calories'),
    protein: document.querySelector('#log-protein'),
    carb: document.querySelector('#log-carb'),
    fat: document.querySelector('#log-fat'),
}; 
const logElement = {
    foddlogDate: document.querySelector('#foodlog-date'),
    foodLogCarb:document.querySelector('#Carb-Prog'),
    foodLogFat:document.querySelector('#Fat-Prog'),
    foodLogProtin:document.querySelector('#Protein-Prog'),
    foodLogCalories:document.querySelector('#Calories-Prog'),
    foodLogPresentageCarb:document.querySelector('#Carb-Persentage'),
    foodLogPresentageFat:document.querySelector('#Fat-Persentage'),
    foodLogPresentageProtin:document.querySelector('#Protein-Persentage'),
    foodLogPresentageCalories:document.querySelector('#Calories-Persentage'),
    logedItemsSection: document.querySelector('#logged-items-list'),
    clearAllfoodlog: document.querySelector('#clear-foodlog'),
    itemsCount: document.querySelector('#itemsCount'),
    addMeal: document.querySelector('#addMeal'),
    weeklyChart: document.querySelector('#weekly-chart'),
    ScanProductBtn:document.querySelector('#ScanProductBtn'),
}           
const servingNumInput = document.querySelector('#servingNum')
const loading = document.querySelector('#app-loading-overlay');

const backToRecipesBtn = document.querySelector('#back-to-meals-btn');
const logMealBtn = document.querySelector('#log-meal-btn');
const logtoSectionBtn = document.querySelector('#logtoSection');
const productsGrid = document.querySelector('#products-grid');
const productSearchInput = document.querySelector('#product-search-input');
const productSearchBtn = document.querySelector('#search-product-btn');
const productCodeInput = document.querySelector('#barcode-input');
const productCodeInputBtn = document.querySelector('#lookup-barcode-btn');
const productCatBtns = document.querySelectorAll('#product-categories button');
const scoreFilterBtns = document.querySelectorAll('#scoreFilterBtns button');
const emptySearch = document.querySelector('#empty-search');

//  -----------------Satrt Sidebar Links project Sections and header--------------------------------
sectionsLinks.forEach(function (link) { 
    
    link.addEventListener('click', function (e) { 

        setActiveLink(link)
        
        // clear all sections with header and serch box
        hideAllSections();

        const selectedSecionId = e.currentTarget.getAttribute('href'); 

        switch (selectedSecionId) {
            case '#search-filters-section':
                mealCategoriesSection.style.display = '';
                allRecipesSection.style.display = '';
                headerP.innerHTML = 'Discover delicious and nutritious recipes tailored for you';
                history.pushState({}, "", "#Recipes");
                break;
            
            case '#products-section':
                headerP.innerHTML = 'Search packaged foods by name or barcode';
                history.pushState({}, "", "#ProductScaneer");
                break;

            case '#foodlog-section':
                headerP.innerHTML = 'Track your daily nutrition and food intake';
                history.pushState({}, "", "#foodlog");
                break;
        }

        document.querySelector(selectedSecionId).style.display = ''; 
        // chancge h1 of the header
        headerH1.textContent = `${link.lastElementChild.textContent}`;
    });
});
// hide all sections 
function hideAllSections() {
    [
        searchFilterSection,
        productsSection,
        foodlogSection,
        mealCategoriesSection,
        allRecipesSection,
        mealDetailsSection
    ].forEach(section => {
        section.style.display = 'none';
    });
}
// disactive all links then make one link clicked active
function setActiveLink(activeLink) {
    sectionsLinks.forEach(link => {
        link.classList.remove('bg-emerald-50', 'text-emerald-700');
        link.classList.add('text-gray-600', 'hover:bg-gray-50');
    });
    activeLink.classList.add('bg-emerald-50', 'text-emerald-700');
    activeLink.classList.remove('text-gray-600', 'hover:bg-gray-50');
}

// ---------------------------- Satrt Sidebar Links project Sections and header --------------------------------------
// ------------------------------------------- Start Menu toggler Btn -----------------------------------------------------------------------
headerMenuBtn.addEventListener("click", () => {
    sidebar.classList.add("show");
    sidebarOverlay.classList.add("show");
});

closeMenuBtn.addEventListener("click", closeSidebar);
sidebarOverlay.addEventListener("click", closeSidebar);

function closeSidebar() {
    sidebar.classList.remove("show");
    sidebarOverlay.classList.remove("show");
}
// ------------------------------------------- End toggler Btn --------------------------------------------------------
// ---------------------- ------------------- Start Display cat crds name ------------------------------------------

let catClass = new RecipesCat(categoriesGrid);
await catClass.displayAllCatGrid();


// ---------------------- ------------------- End Display cat crds name ------------------------------------------
// ---------------------- ------------------- Start Display Chicken cat Recipes ------------------------------------------
let recipecGroupClass = new GroupOfRecipes( 'Chicken', recipesGridContainer, recipesCount, loading);

// displayed at begining
// recipecGroupClass.AllRecipesOneCat();
recipecGroupClass.AllCat();

// ---------------------- ------------------- end Display random cat Recipes ------------------------------------------
// ---------------------- ------------------- Start filter Recipes by catogary cards ------------------------------------------

function FilterRecipeByCatCard() {
    console.log(catClass.catCards)

    catClass.catCards.forEach(card => {
        card.addEventListener('click', async function(e)  {
            let cat = e.currentTarget.dataset.category;
            recipecGroupClass.AllrecipeCatFilter(cat);

            // recipeDetailsDisplay();
        });
    });
}

FilterRecipeByCatCard();
// ---------------------- ------------------- end filter Recipes by catogary cards ------------------------------------------
// ---------------------- ------------------- Start Search Input (name or area)------------------------------------------
searchInput.addEventListener('input', function () { 
    recipecGroupClass.searchRecipe(searchInput.value);
    // recipeDetailsDisplay();
}); 

// ---------------------- ------------------- end Search Input (name or area)------------------------------------------
// ---------------------- ------------------- Start filter Recipes by Country ------------------------------------------

recipeAreaBtns.forEach(function (areaBtn) { 
    areaBtn.addEventListener('click', async function (e) { 

        let btnid = e.currentTarget.id;
        if (btnid == 'AllRecipesBtn') {
            await recipecGroupClass.displayAllRecipes(recipecGroupClass.AllRecipeCats);
        } else {
            await recipecGroupClass.searchRecipe(btnid);
        }
    });
});
// ----------------------------------------- end filter Recipes by Country ------------------------------------------
// // --------------------Start Grid - List View-----------------------------------

gridViewBtn.addEventListener('click', function () {

    listViewBtn.classList.remove('bg-white', 'rounded-md', 'shadow-sm');
    gridViewBtn.classList.add('bg-white', 'rounded-md', 'shadow-sm');

    recipesGridContainer.classList.add('grid-cols-4');
    recipesGridContainer.classList.remove('grid-cols-2');
    
});
listViewBtn.addEventListener('click', function () {
    
    listViewBtn.classList.add('bg-white', 'rounded-md', 'shadow-sm');
    gridViewBtn.classList.remove('bg-white', 'rounded-md', 'shadow-sm');

    recipesGridContainer.classList.remove('grid-cols-4');
    recipesGridContainer.classList.add('grid-cols-2');

});
// // --------------------End Grid - List View-----------------------------------



/*
=======================================================================
                    Recipe Details
============================================================================
*/
let recipeDetailsClass = null;
let nutRecipeClass = null; 
let arrLoggItems = [];

// Event Delication >> make event to the cards container not on the card itself ,by this way I do not need access each card alon
recipesGridContainer.addEventListener("click", async (e) => {
    const card = e.target.closest(".recipe-card");
    if (!card) return;
    const id = card.dataset.mealId;
    hideAllSections();
    mealDetailsSection.style.display = '';
    headerH1.innerHTML = `Recipe Details`;
    headerP.innerHTML = `View full recipe information and nutrition facts`;

    // get and Display Recipe Details
    recipeDetailsClass = new RecipeDetails(id, loading, detailsElements);
    await recipeDetailsClass.AllrecipeDetails();
    let { strMealThumb: src,strMeal: name  } = recipeDetailsClass.recipeDetails;

    // Get and display Nut Details
    nutRecipeClass = new RecipeNutDetails(recipeDetailsClass.ingridentsItems, name,src,nutDetailsElements); 
    await nutRecipeClass.AllNutrition();
});

logMealBtn.addEventListener('click', () => { 
    nutRecipeClass.whenClickLogBtn();
    plusMiunsServing();
})

logtoSectionBtn.addEventListener('click', function () { 
    console.log('aaaaa')
    displayLoogFood();
    let logmealobj = nutRecipeClass.getLogObjInfo();
    logmealobj.servingCount = servingNumInput.value;
    console.log(logmealobj)
    arrLoggItems.push(logmealobj);
    localStorage.setItem('logrecipesArr', JSON.stringify(arrLoggItems));

    nutRecipeClass.closeLogOverlay();

    servingNumInput.value = 1;

    addAlertSucce(logmealobj.name, logmealobj.servingCount, logmealobj.calories);
    
    // to Looooog
    displayLoogFood();
    logElement.clearAllfoodlog.style.display = '';
    displayWeeklyChart();
});

function plusMiunsServing() {
    let servingCount = 1
    document.querySelector('#miunsServings').addEventListener('click', function () { 
        servingCount = servingCount - 0.5;
        if (servingCount <= 0.5) {
            servingCount = 0.5;
        }
        servingNumInput.value = servingCount;
    });
    document.querySelector('#plusServings').addEventListener('click', function () { 
        servingCount = servingCount + 0.5;
        servingNumInput.value = servingCount;
    });
    console.log(servingNumInput.value);
    return servingNumInput.value
}
// ------------ Back to Recipes button -----------------------
backToRecipesBtn.addEventListener('click', function () { 
    mealDetailsSection.style.display = 'none';
    searchFilterSection.style.display = '';
    mealCategoriesSection.style.display = '';
    allRecipesSection.style.display = '';
    
});
/*
=======================================================================
                    Food Log
============================================================================
*/

function displayLoogFood() {
    let totalCalories = 0, totalCarb = 0, totalFat = 0, totalProtin = 0;
    let totalCaloriesPresentage = 0, totalCarbPresentage = 0, totalFatPresentage = 0, totalProtinPresentage = 0;
    let cartona = '';

    console.log(arrLoggItems)
    for (let i = 0; i < arrLoggItems.length; i++){
        totalCalories += arrLoggItems[i].calories;
        totalCarb += arrLoggItems[i].carb;
        totalFat += arrLoggItems[i].fat;
        totalProtin += arrLoggItems[i].protein;

        totalCaloriesPresentage += Number(arrLoggItems[i].CaloriesPer);
        totalCarbPresentage += Number(arrLoggItems[i].carbPer);
        totalFatPresentage += Number(arrLoggItems[i].fatPer);
        totalProtinPresentage += Number(arrLoggItems[i].protinPer);


        cartona += getLoggedItems(arrLoggItems[i], i);
        
    }
    logElement.foddlogDate.innerHTML = new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'short',
                  day: 'numeric'
              });
    logElement.foodLogCarb.innerHTML = totalCarb;
    logElement.foodLogFat.innerHTML = totalFat;
    logElement.foodLogProtin.innerHTML = totalProtin;
    logElement.foodLogCalories.innerHTML = totalCalories;

    // logElement.foodLogCarb.innerHTML = `${totalCarbPresentage> 100?100:totalCarbPresentage}%`;
    // logElement.foodLogFat.innerHTML = `${totalFatPresentage> 100?100:totalFatPresentage}%`;
    // logElement.foodLogProtin.innerHTML = `${totalProtinPresentage > 100?100:totalProtinPresentage}%`;
    // logElement.foodLogCalories.innerHTML = `${totalCaloriesPresentage >100?100:totalCaloriesPresentage}%`;

    logElement.foodLogPresentageCarb.style = `width: ${totalCarbPresentage> 100?100:totalCarbPresentage}%`;
    logElement.foodLogPresentageFat.style = `width: ${totalFatPresentage> 100?100:totalFatPresentage}%`;
    logElement.foodLogPresentageProtin.style = `width: ${totalProtinPresentage > 100?100:totalProtinPresentage}%`;
    logElement.foodLogPresentageCalories.style = `width: ${totalCaloriesPresentage >100?100:totalCaloriesPresentage}%`;

    logElement.logedItemsSection.innerHTML = cartona;

    logElement.itemsCount.innerHTML = ` Items Logged Items (${arrLoggItems.length})`; 
}
displayLoogFood();

// at first loading
if (JSON.parse(localStorage.getItem('logrecipesArr'))) {
    arrLoggItems = JSON.parse(localStorage.getItem('logrecipesArr'));
    console.log(arrLoggItems)
    displayLoogFood();
    displayWeeklyChart()
    logElement.clearAllfoodlog.style.display = '';
    
} else {
    logElement.logedItemsSection.innerHTML = NoLoggedItems();
    logElement.clearAllfoodlog.style.display = 'none';
    
}
function getDayes() {
    const weekDays = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
        const day = new Date(today);

        day.setDate(today.getDate() - i);

        weekDays.push({
            dayName: day.toLocaleDateString('en-US', {
                weekday: 'short'
            }),
            dayNumber: day.getDate(),
            fullDate: day.toLocaleDateString('en-US'), // 7/5/2026
        });
        
    }
    console.log(weekDays);
    return weekDays
    
}
function displayWeeklyChart() {
    console.log(arrLoggItems[0]);
    let weekDays = getDayes();
    let box = '';
    
    weekDays.forEach((day, index) => {
        let totalCalories = 0;
    const mealsOfDay = arrLoggItems.filter(item => item.fullDate === day.fullDate);
    const isToday = index === weekDays.length - 1;
    mealsOfDay.forEach(meal => {
        totalCalories += meal.calories * meal.servingCount;
    });
    box += `
        <div class="text-center p-4 rounded-2xl ${
            isToday ? "bg-indigo-100" : ""
        }">
            <p class="text-gray-500">${day.dayName}</p>

            <h3 class="text-2xl font-semibold mt-1">
                ${day.dayNumber}
            </h3>
            <p class="mt-5 text-2xl font-bold ${totalCalories ? "text-emerald-600" : "text-gray-300"}">
                    ${totalCalories}
            </p>
            <p class="${totalCalories ? "text-emerald-600" : "text-gray-300"}">
                kcal
            </p>
            <p>${mealsOfDay.length} items</p>
        </div>
    `;
    });
    

   logElement.weeklyChart.innerHTML = box;
}

function getLoggedItems(arr,index) {
    return `<div class="bg-white rounded-2xl p-5 flex items-center justify-between shadow-sm border border-gray-100">
        <!-- Left -->
        <div class="flex items-center gap-4">
            <img
                src="${arr.src}"
                alt="${arr.name}"
                class="w-16 h-16 rounded-2xl object-cover"
            >
            <div>
                <h3 class="text-lg font-bold text-gray-900">
                    ${arr.name}
                </h3>
                <div class="flex items-center gap-2 mt-1 text-md">
                    <span class="text-gray-500">${arr.servingCount} serving</span>

                    <span class="text-gray-300">•</span>

                    <span class="text-emerald-600 ">
                         ${arr.where} 
                    </span>
                </div>
                <p class="text-gray-400 mt-2 text-sm">
                    ${arr.time}
                </p>
            </div>
        </div>
        <!-- Right -->
        <div class="flex items-center gap-3">
            <!-- Calories -->
            <div class="text-center">
                <p class="text-xl font-bold text-emerald-600">
                    ${arr.calories * arr.servingCount}
                </p>
                <p class="text-gray-500">
                    kcal
                </p>
            </div>
            <!-- Protein -->
            <span class="px-4 py-2 rounded-xl bg-gray-50 text-blue-700 ">
                ${arr.protein * arr.servingCount}g P
            </span>
            <!-- Carbs -->
            <span class="px-4 py-2 rounded-xl bg-yellow-50 text-yellow-700 ">
                ${arr.carb * arr.servingCount}g C
            </span>
            <!-- Fat -->
            <span class="px-4 py-2 rounded-xl bg-purple-50 text-purple-700 ">
                ${arr.fat * arr.servingCount}g F
            </span>
            <!-- Delete -->
            <button  data-index="${index}"
                class="delete-btn w-10 h-10 flex items-center justify-center rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-500 transition"
            ><i class="fa-solid fa-trash"></i>
            </button>
        </div>
    </div>`
}

function NoLoggedItems() {
    return `<div class="text-center py-8 text-gray-500">
                  <i
                    class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"
                  ></i>
                  <p class="font-medium">No meals logged today</p>
                  <p class="text-sm">
                    Add meals from the Meals page or scan products
                  </p>
                </div>`;
}

// delete All 
function deletAllItems() {
    arrLoggItems.length = 0;
    logElement.itemsCount.innerHTML =   'Logged Items (0)';
    logElement.logedItemsSection.innerHTML = NoLoggedItems();

    logElement.clearAllfoodlog.style.display = 'none';

    localStorage.setItem('logrecipesArr', JSON.stringify(arrLoggItems));
    displayLoogFood();
    displayWeeklyChart();
    
}
logElement.clearAllfoodlog.addEventListener('click', deletAllItems);
// delet one item--------
logElement.logedItemsSection.addEventListener('click', function (e) {
    const btn = e.target.closest(".delete-btn");

    if (!btn) return;
    const index = Number(btn.dataset.index);;
    console.log(index);
    deleteoneItem(index);

});
function deleteoneItem(i) {
    arrLoggItems.splice(i, 1);
    localStorage.setItem('logrecipesArr', JSON.stringify(arrLoggItems));
    displayLoogFood();
    displayWeeklyChart();

    if (arrLoggItems.length <= 0) {
        logElement.clearAllfoodlog.style.display = 'none';
    }
}



logElement.addMeal.addEventListener('click', function () { 
    hideAllSections();
    mealCategoriesSection.style.display = '';
    allRecipesSection.style.display = '';
    searchFilterSection.style.display = '';

});
logElement.ScanProductBtn.addEventListener('click', function () { 
    hideAllSections();
    productsSection.style.display = '';
});

/*
=======================================================================
                    Product Scanner
============================================================================
*/

let productClass = new Product(productsGrid,emptySearch);


productSearchBtn.addEventListener('click', async () => {
    let searchItem = productSearchInput.value;
    await productClass.searchProduct(searchItem);
});

productCodeInputBtn.addEventListener('click', async () => {
    let code = productCodeInput.value;
    await productClass.searchProductCode(code);
    console.log(code)
});

productCatBtns.forEach((btn) => { 
    btn.addEventListener('click', async () => { 
        let cat = btn.dataset.cat.toLowerCase();
        await productClass.searchProductByCat(cat);

    });
});
// scoreFilterBtns.forEach((score) => {
//     score.addEventListener('click', () => { 
//         console.log(score.dataset.grade);
//     });
// });

// card btn will do same as logtoSectionBtn
productsGrid.addEventListener('click', (e) => {
    const card = e.target.closest("#logFromProduct");

    if (!card) return;

    let productDetails = card.dataset.obj.split(',');
    console.log(card.dataset.obj.split(','))

    let objLog = {
        name: productDetails[0],
        src: productDetails[1],
        calories: productDetails[2],
        carbs: productDetails[3],
        fat: productDetails[4],
        protein: productDetails[5],
       fullDate: new Date().toLocaleDateString('en-US'),
       time: new Date().toLocaleTimeString('en-US', {
               hour: 'numeric',
               minute: '2-digit',
               hour12: true
       }),
        servingCount: 1,
        where:'Product'
    }
    arrLoggItems.push(objLog);
    localStorage.setItem('logrecipesArr', JSON.stringify(arrLoggItems));

    addAlertSucce(objLog.name,objLog.servingCount, objLog.calories);

    // to Looooog
    displayLoogFood();
    logElement.clearAllfoodlog.style.display = '';
    displayWeeklyChart();
    
    // const id = card.dataset.mealId;
});

 function addAlertSucce(name,serving,calories) {
    Swal.fire({
    position: "Center",
    icon: "success",
    title: "Meal Logged !",
    text: `${name} (${serving} Serving) has been add to your daily log`,
    footer: `<p class='font-bold text-2xl text-emerald-700'>+${calories}</p>`,
    showConfirmButton: false,
    timer: 1500
    });
}