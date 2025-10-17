new Vue({
    el: "#recipe-detail",
    data: {
      recipe: {},
    },
    methods: {
      traducirTexto(texto) {
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            resolve(`Traducido: ${texto}`);
          }, 1000);
        });
      },
    },
    mounted() {
      const urlParams = new URLSearchParams(window.location.search);
      const recipeId = urlParams.get("recipeId");

      if (recipeId) {
        fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`
        )
          .then((response) => response.json())
          .then((data) => {
            if (data.meals && data.meals.length > 0) {
              this.recipe = data.meals[0];
              this.recipe.ingredients = [];
              this.recipe.srtInstructions = this.traducirTexto(
                this.recipe.strInstructions
              )

              for (let i = 1; i <= 20; i++) {
                const ingredient = `strIngredient${i}`;
                const measure = `strMeasure${i}`;
                if (this.recipe[ingredient] && this.recipe[measure]) {
                  this.recipe.ingredients.push(
                    `${this.recipe[measure]} ${this.recipe[ingredient]}`
                  );
                }
              }
            } else {
              console.error("No se encontraron detalles de la receta");
            }
          })
          .catch((error) => {
            console.error("Error fetching recipe details:", error);
          });
      } else {
        console.error("No se proporcionó ningún ID de receta en la URL");
      }
    },
  });