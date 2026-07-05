export default class RecipeDetails{
    constructor(id,loading,detailsElements) {
        this.id = id;
        this.loading = loading;
        this.detailsElements = detailsElements;
        this.recipeDetails = [];
        this.ingridentsItems = [];
    }
    apiRecipeDetails() {
        return `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${this.id }`;
    }
    async AllrecipeDetails() {
        this.recipeDetails = await this.getRecipeDetails(this.apiRecipeDetails());
        this.recipeDetails = this.recipeDetails['meals'][0];
        this.displayIngridents();
        this.displayInstructions();
        this.displaySomeDetails();
        this.displayVedio();
    }
    async getRecipeDetails(URL) {
        this.loading.style.display = ''
        try {
            let respons = await fetch(URL);
            let data = await respons.json();
            
            return data;
        } catch (error) {
            console.log(error);
        } finally {
            this.loading.style.display = 'none'
        }
    }

    displayIngridents() {
        let cartona = '';
        this.ingridentsItems = []
        for (let i = 1; i <= 20; i++){
            let measure = this.recipeDetails[`strMeasure${i}`];
            let ingre = this.recipeDetails[`strIngredient${i}`];
            if (ingre) {
                cartona +=  `<div
                class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
                >
                <input
                    type="checkbox"
                    class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                />
                <span class="text-gray-700">
                    <span class="font-medium text-gray-900">${measure}</span> ${ingre}
                </span>
                </div>`
                this.ingridentsItems.push(ingre);
            }
        }
        this.detailsElements.ingredientGrid.innerHTML = cartona;
        this.detailsElements.ingredientCount.innerHTML = `${this.ingridentsItems.length} items`;
    }

    displayInstructions() {
        let strInstructions = this.recipeDetails.strInstructions;
        strInstructions = strInstructions.split(/\r?\n/).map(step => step.replace(/^(Step\s*)?\d+[:.]?\s*/i, "", "")).filter(step => step.trim() !== "");

        this.detailsElements.strInstructions.innerHTML = strInstructions.map(function (instr, index) {
            return `<div
                    class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                >
                    <div
                    class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
                    >
                    ${index+1}
                    </div>
                    <p class="text-gray-700 leading-relaxed pt-2">
                    ${instr}
                    </p>
                </div>`
        }).join('');
    }

    displaySomeDetails() {
        let {strMealThumb: src, strMeal: name ,strCategory, strArea, strTags} = this.recipeDetails;
        this.detailsElements.img.src = `${src}`;
        this.detailsElements.img.alt = `${name}`;

        this.detailsElements.strCategory.innerHTML = `${strCategory}`;
        this.detailsElements.strArea.innerHTML = `${strArea}`;

        if (strTags) {
            let box = '';
            strTags = strTags.split(',');
            for (let tag of strTags) {
                box+=`<span
                    class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full"
                    >${tag}</span
                >`
            }
            this.detailsElements.strTags.innerHTML = box;
        }
        this.detailsElements.strMeal.innerHTML = `${name}`
    }

    displayVedio() {
        if (this.recipeDetails.strYoutube) {
            let vedioId = this.recipeDetails.strYoutube.split('v=')[1];
            this.detailsElements.iframeVedio.src = `https://www.youtube.com/embed/${vedioId}`;
            this.detailsElements.vedioSection.style.display = '';
        } else {
            this.detailsElements.vedioSection.style.display = 'none';
        }
    }

}


