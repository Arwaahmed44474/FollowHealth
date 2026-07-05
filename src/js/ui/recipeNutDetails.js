export default class RecipeNutDetails {
    constructor(ingridentsItems,recipeName,recipesrc, nutDetailsElements) {
      this.ingridentsItems = ingridentsItems;
      this.recipeName = recipeName;
      this.recipesrc = recipesrc;
      this.nutDetailsElements= nutDetailsElements
      this.NutritionFactsContainer = this.nutDetailsElements.NutritionFactsContainer;
      this.nutRecipe = [];
      this.servingCount = 1;
  }
  apiNutrition() {
        return `https://nutriplan-api.vercel.app/api/nutrition/analyze`;
    }
    async getNutrition(URL, ingredients, recipeName) {
      console.log(ingredients, recipeName);
      this.NutritionFactsContainer.innerHTML = this.getLoadingHTMl();
      try {
            let respons = await fetch(URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-api-key": "cW0nXRRaC5Oh0Njc41QnNHR6F6gU0iSD1obpe5MP"
                },
                body: JSON.stringify({
                    recipeName,
                    ingredients
                })
            });
            console.log(respons.status);
            console.log(respons.ok);

          let data = await respons.json();
          console.log( data.data);
          return data.data;
        } catch (error) {
            console.log(error);
            console.log(ingredients,recipeName)
      } finally {
        this.NutritionFactsContainer.innerHTML = this.getLoadingHTMl();
        }
    }
  async AllNutrition() {
    this.nutRecipe = await this.getNutrition(this.apiNutrition(),this.ingridentsItems, this.recipeName);
    this.displayRightCol(); 
    this.activeLogBtn();
    return this.nutRecipe
    }
    displayRightCol() {
      let nutDetails = this.nutRecipe;
      this.NutritionFactsContainer.innerHTML =`<h2
              class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
            >
              <i class="fa-solid fa-chart-pie text-emerald-600"></i>
              Nutrition Facts
            </h2>
            <div id="nutrition-facts-container">
              <p class="text-sm text-gray-500 mb-4">Per serving</p>

              <div
                class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
              >
                <p class="text-sm text-gray-600">Calories per serving</p>
                <p class="text-4xl font-bold text-emerald-600">${nutDetails.perServing.calories}</p>
                <p class="text-xs text-gray-500 mt-1">Total: ${nutDetails.totals.calories} cal</p> 
              </div>

              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                    <span class="text-gray-700">Protein</span> 
                  </div>
                  <span class="font-bold text-gray-900">${nutDetails.perServing.protein}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                  <div
                    class="bg-emerald-500 h-2 rounded-full"
                    style="width: ${this.proteinPersentage()}%"
                  ></div>
                </div>

                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span class="text-gray-700">Carbs</span>
                  </div>
                  <span class="font-bold text-gray-900">${nutDetails.perServing.carbs}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                  <div
                    class="bg-blue-500 h-2 rounded-full"
                    style="width: ${this.carbsPersentage()}%"
                  ></div>
                </div>

                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                    <span class="text-gray-700">Fat</span>
                  </div>
                  <span class="font-bold text-gray-900">${nutDetails.perServing.fat}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                  <div
                    class="bg-purple-500 h-2 rounded-full"
                    style="width: ${this.fatPersentage()}%"
                  ></div>
                </div>

                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                    <span class="text-gray-700">Fiber</span>
                  </div>
                  <span class="font-bold text-gray-900">${nutDetails.perServing.fiber}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                  <div
                    class="bg-orange-500 h-2 rounded-full"
                    style="width: ${this.fiberPersentage()}%"
                  ></div>
                </div>

                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                    <span class="text-gray-700">Sugar</span>
                  </div>
                  <span class="font-bold text-gray-900">${nutDetails.perServing.sugar}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                  <div
                    class="bg-pink-500 h-2 rounded-full"
                    style="width: ${this.sugarPersentage()}%"
                  ></div>
                </div>
              </div>

              <div class="mt-6 pt-6 border-t border-gray-100">
                <h3 class="text-sm font-semibold text-gray-900 mb-3">
                  Other
                </h3>
                <div class="grid grid-cols-2 gap-3 text-sm">
                  <div class="flex justify-between">
                    <span class="text-gray-600">Cholesterol</span>
                    <span class="font-medium">${nutDetails.perServing.cholesterol}gm</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-gray-600">Sodium</span>
                    <span class="font-medium">${nutDetails.perServing.sodium}gm</span>
                  </div>
                  
                </div>
              </div>
            </div>`
      this.nutDetailsElements.servings.innerHTML = `${nutDetails.servings} servings`;
      this.nutDetailsElements.calories.innerHTML = `${nutDetails.perServing.calories} cal/serving`;
  }
  proteinPersentage() {
    return Math.min(Math.round( (this.nutRecipe.perServing.protein  * 100   / 50)));
  }
  carbsPersentage() {
    return Math.min(Math.round((this.nutRecipe.perServing.carbs * 100) / 250));
  }
  fatPersentage() {
    return Math.min(Math.round( (this.nutRecipe.perServing.fat  * 100   / 50)));
  }
  fiberPersentage() {
    return Math.min(Math.round( (this.nutRecipe.perServing.fiber  * 100   / 50)));
  }
  sugarPersentage() {
    return Math.min(Math.round( (this.nutRecipe.perServing.sugar  * 100   / 50)));
  }
  CaloriesPersentage() {
    return Math.min(Math.round( (this.nutRecipe.perServing.calories  * 100   / 2000)));
  }
  getLoadingHTMl() {
    this.DisactiveLogBtn(); 
    return `<div class="text-center">
                    <div class="relative w-20 h-20 mx-auto mb-6">
                    <div
                        class="absolute inset-0 rounded-xl bg-linear-to-br from-emerald-400 to-teal-600 animate-pulse"
                    ></div>
                    <div class="absolute inset-0 flex items-center justify-center">
                        <i class="fa-solid fa-leaf text-white text-3xl animate-bounce"></i>
                    </div>
                    </div>
                    <h2 class="text-2xl font-bold text-gray-900 mb-2">NutriPlan</h2>
                    <p class="text-gray-500 mb-2">Calculating Nutritions</p>
                    <p class="text-gray-500 mb-4">Analiysing Ingridents</p>
                    <div class="flex items-center justify-center gap-1">
                    <div
                        class="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"
                        style="animation-delay: 0ms"
                    ></div>
                    <div
                        class="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"
                        style="animation-delay: 150ms"
                    ></div>
                    <div
                        class="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"
                        style="animation-delay: 300ms"
                    ></div>
                    </div>
                </div>`;
  }
  
  activeLogBtn() {
    this.nutDetailsElements.logMealBtn.disabled = false;
    this.nutDetailsElements.logMealBtn.innerHTML = `<i class="fa-solid fa-clipboard-list"></i>
               <span>Log This Meal</span>`; 
      this.nutDetailsElements.logMealBtn.classList.replace('bg-gray-300', 'bg-blue-600');
  }
  DisactiveLogBtn() {
    this.nutDetailsElements.logMealBtn.disabled = true;
    this.nutDetailsElements.logMealBtn.innerHTML = `<i class="fa-solid fa-spinner fa-fade"></i>
              <span>Calculating</span>`;
    this.nutDetailsElements.logMealBtn.classList.replace('bg-blue-600', 'bg-gray-300');
  }

  // -handel light Container of the log add
  whenClickLogBtn() {
    this.openLogOverlay();

    this.fillLogCard();

    this.nutDetailsElements.logOverLayer.addEventListener('click',  (e) => {
      if (e.target == this.nutDetailsElements.logOverLayer) {
        this.closeLogOverlay();
      }
    });
    this.nutDetailsElements.LogCancelBtn.addEventListener('click', () => {
      this.closeLogOverlay();
    });

  }

  closeLogOverlay() {
    this.nutDetailsElements.logOverLayer.classList.add('hidden');
  }
  openLogOverlay() {
    this.nutDetailsElements.logOverLayer.classList.remove('hidden');
  }

  fillLogCard() {
    this.nutDetailsElements.img.src = this.recipesrc;
    this.nutDetailsElements.name.innerHTML = this.recipeName;
    this.nutDetailsElements.logCalorie.innerHTML = this.nutRecipe.perServing.calories;
    this.nutDetailsElements.protein.innerHTML = this.nutRecipe.perServing.protein;
    this.nutDetailsElements.carb.innerHTML = this.nutRecipe.perServing.carbs;
    this.nutDetailsElements.fat.innerHTML = this.nutRecipe.perServing.fat;

  }

  getLogObjInfo() {
    let LogObj = {
      src: this.recipesrc,
      name: this.nutRecipe.recipeName,
      calories: this.nutRecipe.perServing.calories,
      carb: this.nutRecipe.perServing.carbs,
      fat:this.nutRecipe.perServing.fat,
      protein: this.nutRecipe.perServing.protein,
      protinPer: this.proteinPersentage(),
      carbPer: this.carbsPersentage(),
      fatPer: this.fatPersentage(),
      CaloriesPer: this.CaloriesPersentage(),
      date: new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'short',
                  day: 'numeric'
      }),
      fullDate: new Date().toLocaleDateString('en-US'),
      time: new Date().toLocaleTimeString('en-US', {
              hour: 'numeric',
              minute: '2-digit',
              hour12: true
              }),
      servingCount: 1,
      where:'Recipe'
    }

    return LogObj;
  }
}