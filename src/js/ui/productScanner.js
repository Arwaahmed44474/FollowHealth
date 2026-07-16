export default class Product {
    constructor(productContainer,emptySearch) {
        this.productContainer = productContainer;
        this.emptySearch = emptySearch;
        this.product;
        this.productSearchArr = [];
    }
    bultiApiByName(name) {
        return `https://nutriplan-api.vercel.app/api/products/search?q=${name}&page=1&limit=24`;
    }
    bultiApiByBarCode(code) {
        return `https://nutriplan-api.vercel.app/api/products/barcode/${code}`;
    }
    bultiApiByCat(cat) {
        return `https://nutriplan-api.vercel.app/api/products/category/${cat}`;
    }
    async getProducte(URL) {
        this.emptySearch.style.display = '';
        try {
            let respons = await fetch(URL);
            let data = await respons.json();            
            return data.results;
        } catch (error) {
            console.log(error);
        }
    }
    async getProducteCode(URL) {
        try {
            let respons = await fetch(URL);
          let data = await respons.json(); 
          console.log('a',data.result)
            return data.result;
        } catch (error) {
            console.log(error);
        }
    }
    async searchProduct(name) {
        this.productSearchArr = await this.getProducte(this.bultiApiByName(name));
        
        if (this.productSearchArr.length !== 0) {
            this.displayProducts();
        } 
    }
    async searchProductCode(code) {
      this.productSearchArr = await this.getProducteCode(this.bultiApiByBarCode(code));
      console.log('codArr',this.productSearchArr[0])
        if (this.productSearchArr.length !== 0) {
          this.displayProductsbyCode();
      } 
      
    }
    async searchProductByCat(cat) {
        this.productSearchArr  = await this.getProducte(this.bultiApiByCat(cat));
        this.displayProducts();
    }


    displayProducts() {
        let cartona = '';
        for (let i = 0; i < this.productSearchArr.length; i++){
            cartona += this.getProductCartona(this.productSearchArr[i]);
        }
        
        this.productContainer.innerHTML = cartona;
        this.emptySearch.style.display = 'none';
  }
  displayProductsbyCode() {
        let cartona = this.getProductCartona(this.productSearchArr);
        
        this.productContainer.innerHTML = cartona;
        this.emptySearch.style.display = 'none';
    }

    getProductCartona(product) {
        return `<div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="7613034626844"
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${product.image}"
                    alt="Product Name"
                    loading="lazy"
                  />
                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${product.nutritionGrade}
                  </div>

                  <!-- NOVA Badge --> 
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA ${product.novaGroup}"
                  >
                    ${product.novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${product.brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                        ${product.name}
                  </h3>
                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>${product.nutrients.carbs}g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${product.nutrients.calories} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${Math.round(product.nutrients.protein)}g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${Math.round(product.nutrients.carbs)} g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${product.nutrients.fat}g</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${Math.round(product.nutrients.sugar)}g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                  <div class="flex flex-wrap justify-center my-3">
                    <button
                    id="logFromProduct" data-obj='${product.name},${product.image},${product.nutrients.calories},${product.nutrients.carbs},${product.nutrients.fat},${product.nutrients.protein}'
                    class="flex items-center py-1 px-2  bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
                    > 
                    <i class="fa-solid fa-clipboard-list"></i>
                    <span class='text-sm'>Log This Meal</span>
                    </button>
                </div>
                </div>
              </div>`;
  }
  
  searchByLetterScore() {
    
  }
}


