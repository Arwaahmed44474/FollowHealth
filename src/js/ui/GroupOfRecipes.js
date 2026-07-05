export default class GroupOfRecipes {
    constructor(recipe,recipesGridContainer,recipesCount, loading) {
        this.recipe = recipe;
        this.recipesContainer = recipesGridContainer;
        this.recipesCount = recipesCount;
        this.recipeCards = [];       
      this.loading = loading;  
      this.AllRecipeCats = [];
    }
    bultiApi() {
        return `https://nutriplan-api.vercel.app/api/meals/search?q=${this.recipe}&page=1&limit=25`;
    }
    apiAllCatRecipes() {
        return `https://nutriplan-api.vercel.app/api/meals/search?q=&page=1&limit=25`;
    }
    apifilterByCat(cat) {
        return `https://nutriplan-api.vercel.app/api/meals/filter?category=${cat}&page=1&limit=25`;
    }
  async getRecipes(URL) {
      this.loading.style.display = ''
      try {
          let respons = await fetch(URL);
          let data = await respons.json();
          return data.results;
        } catch (error) {
            console.log(error);
      } finally {
          this.loading.style.display = 'none'
        }
    }

    // get All random cat catogary limit 25
  async AllCat() {
    this.AllRecipeCats = await this.getRecipes(this.apiAllCatRecipes());
    this.displayAllRecipes(this.AllRecipeCats);
  }
  async AllRecipesOneCat() {
      let firstCatRecipes = await this.getRecipes(this.bultiApi());
      this.displayAllRecipes(firstCatRecipes);
  }
  async AllrecipeCatFilter(cat) {
    let filteringArr = await this.getRecipes(this.apifilterByCat(cat));
    this.displayAllRecipes(filteringArr);
  }

  getHTMLEle(recipe) {
    return `<div
          class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
          data-meal-id="${recipe.id}"
        >
          <div class="relative h-48 overflow-hidden">
            <img
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              src="${recipe.thumbnail}"
              alt="${recipe.name}"
              loading="lazy"
            />
            <div class="absolute bottom-3 left-3 flex gap-2">
              <span
                class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
              >
                ${recipe.category}
              </span>

              ${recipe.area? `<span
                class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
              >
                ${recipe.area}
              </span>` : ''}

            </div>
          </div>
          <div class="p-4">
            <h3
              class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
            >
              ${recipe.name}
            </h3>
            <p class="text-xs text-gray-600 mb-3 line-clamp-2">
              ${recipe.instructions}
            </p>
            <div class="flex items-center justify-between text-xs">
              <span class="font-semibold text-gray-900">
                <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                ${recipe.category}
              </span>
              <span class="font-semibold text-gray-500">
                <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                ${recipe.area?recipe.area:'International'}
              </span>
            </div>
          </div>
        </div>`;
  }
  
    displayAllRecipes(Arr) {
        console.log(Arr)
        let recipesBox = Arr.map(recipe => this.getHTMLEle(recipe)).join('');
        
        this.recipesContainer.innerHTML = recipesBox;
        this.recipesCount.innerHTML = `Showing ${Arr.length} recipes`;
        this.recipeCards = this.recipesContainer.querySelectorAll('.recipe-card');
    }
  searchRecipe(term) {
    let allCatRecipes = this.AllRecipeCats;
    console.log(this.AllRecipeCats)
    let box = '';
    let count = 0;
    let searchTerm = term.toLocaleLowerCase().trim();

    for (let i = 0; i < allCatRecipes.length; i++){
        // some areas in Api is equal null 
        let area = allCatRecipes[i].area? allCatRecipes[i].area:'';

        if (allCatRecipes[i].name.toLocaleLowerCase().includes(searchTerm)  || area.toLocaleLowerCase().includes(searchTerm)) {
            box += this.getHTMLEle(allCatRecipes[i]);
            count++;
        }
    }

    this.recipesContainer.innerHTML = box;
    this.recipesCount.innerHTML = `Showing ${count} recipes`;
    
  this.recipeCards = this.recipesContainer.querySelectorAll('.recipe-card');
    }

}