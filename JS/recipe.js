new Vue({
    el: '#app',
    data: {
        recetas: [],
        favoritos: [],
        searchQuery: '',
        error: null,
        loading: false
    },
    methods: {
        async BuscarRecetas() {
            this.loading = true;
            this.error = null;
            try {
                const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${this.searchQuery}`);
                const recetas = response.data.meals.map(meal => ({
                    id: meal.idMeal,
                    name: meal.strMeal,
                    image: meal.strMealThumb
                }));
                this.recetas = recetas;
            } catch (err) {
                this.error = 'Hubo un error al obtener los datos';
            } finally {
                this.loading = false;
            }
        },
        async verDetalleReceta(recipeId) {
            try {
                // Redirigir a la página de detalles de la receta con los datos recibidos
                window.location.href = `recipe-detail.html?recipeId=${recipeId}`;

            } catch (error) {
                console.error('Error al obtener los detalles de la receta:', error);
            }
        },
        toggleFavorito(receta) {
            const index = this.favoritos.findIndex(fav => fav.id === receta.id);
            if (index === -1) {
                this.favoritos.push(receta);
            } else {
                this.favoritos.splice(index, 1);
            }


            this.guardarFavoritosEnLocalStorage();
        },
        guardarFavoritosEnLocalStorage() {
            // Guardar los favoritos en el almacenamiento local como una cadena JSON
            localStorage.setItem('favoritos', JSON.stringify(this.favoritos));
        },
        cargarFavoritosDesdeLocalStorage() {
            const favoritosGuardados = localStorage.getItem('favoritos');
            if (favoritosGuardados) {
                this.favoritos = JSON.parse(favoritosGuardados);
            }
        }
    },
    mounted() {
        this.cargarFavoritosDesdeLocalStorage();
        this.BuscarRecetas();
    }
});
