// =========== Loading Spinner Design ============
/*
<div class="flex items-center justify-center py-12">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
</div>
*/

// =========== Empty State Design ============
/*
<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No recipes found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>
*/



// --------------------  cat Cards -----------------------------------------------
export default class RecipesCat {
    constructor(categoriesGrid) {
        this.categoriesGrid = categoriesGrid;
        this.allCat = [];
        this.catCards;
    }
    bultiApi() {
        return `https://nutriplan-api.vercel.app/api/meals/categories`;
    }
    async getRecipes() {
        try {
            let respons = await fetch(this.bultiApi());
            let data = await respons.json();            
            return data.results;
        } catch (error) {
            console.log(error);
        }
    }
    async displayAllCatGrid() {

        this.allCat = await this.getRecipes();

        let box = '';
        const categoryStyles = this.getCatCardsStyle()

        for (let i = 0; i < this.allCat.length; i++){
            const style = categoryStyles[`${this.allCat[i].name}`];
            
            box += `
                <div data-category="${this.allCat[i].name}" class="category-card bg-gradient-to-br ${style.card} rounded-xl p-3 border ${style.border}">
                    <div class="flex items-center gap-2.5">
                        <div class="text-white w-9 h-9 bg-gradient-to-br ${style.bg} rounded-lg flex items-center justify-center">
                            <i class="fa-solid ${style.icon}"></i>
                        </div>

                        <div>
                            <h3 class="text-sm font-bold text-gray-900">${this.allCat[i].name}</h3>
                        </div>
                    </div>
                </div>`;
        }
        this.categoriesGrid.innerHTML = box;
        this.catCards = document.querySelectorAll('.category-card');
    }
    getCatCardsStyle() {
        return {
                Beef: {
                    icon: "fa-cow",
                    bg: "from-red-400 to-red-500",
                    card: "from-red-50 to-red-100",
                    border: "border-red-200 hover:border-red-400"
                },
                Chicken: {
                    icon: "fa-drumstick-bite",
                    bg: "from-orange-400 to-yellow-500",
                    card: "from-orange-50 to-yellow-50",
                    border: "border-orange-200 hover:border-orange-400"
                },
                Dessert: {
                    icon: "fa-ice-cream",
                    bg: "from-pink-400 to-rose-500",
                    card: "from-pink-50 to-rose-50",
                    border: "border-pink-200 hover:border-pink-400"
                },
                Lamb: {
                    icon: "fa-drumstick-bite",
                    bg: "from-amber-400 to-orange-500",
                    card: "from-amber-50 to-orange-50",
                    border: "border-amber-200 hover:border-amber-400"
                },
                Seafood: {
                    icon: "fa-fish",
                    bg: "from-sky-400 to-cyan-500",
                    card: "from-sky-50 to-cyan-50",
                    border: "border-blue-200 hover:border-blue-400"
                },
                Vegetarian: {
                    icon: "fa-carrot",
                    bg: "from-green-400 to-emerald-500",
                    card: "from-green-50 to-emerald-50",
                    border: "border-green-200 hover:border-green-400"
                },
                Vegan: {
                    icon: "fa-leaf",
                    bg: "from-lime-400 to-green-500",
                    card: "from-lime-50 to-green-50",
                    border: "border-lime-200 hover:border-lime-400"
                },
                Pasta: {
                    icon: "fa-wheat-awn",
                    bg: "from-yellow-400 to-amber-500",
                    card: "from-yellow-50 to-amber-50",
                    border: "border-yellow-200 hover:border-yellow-400"
                },
                Breakfast: {
                    icon: "fa-mug-hot",
                    bg: "from-sky-400 to-cyan-500",
                    card: "from-sky-50 to-cyan-50",
                    border: "border-blue-200 hover:border-blue-400"
                },
                Starter: {
                    icon: "fa-bowl-food",
                    bg: "from-yellow-400 to-amber-500",
                    card: "from-yellow-50 to-amber-50",
                    border: "border-yellow-200 hover:border-yellow-400"
                },
                Side: {
                    icon: "fa-bread-slice",
                    bg: "from-amber-400 to-orange-500",
                    card: "from-amber-50 to-orange-50",
                    border: "border-amber-200 hover:border-amber-400"
                },
                Pork: {
                    icon: "fa-bacon",
                    bg: "from-rose-400 to-red-500",
                    card: "from-rose-50 to-red-50",
                    border: "border-rose-200 hover:border-rose-400"
                },
                Goat: {
                    icon: "fa-cow",
                    bg: "from-pink-400 to-rose-500",
                    card: "from-pink-50 to-rose-50",
                    border: "border-pink-200 hover:border-pink-400"
                },
                Miscellaneous: {
                    icon: "fa-utensils",
                    bg: "from-gray-400 to-gray-500",
                    card: "from-gray-50 to-gray-100",
                    border: "border-gray-200 hover:border-gray-400"
                }
        };
    }
}

