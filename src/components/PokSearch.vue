<script setup>
import { ref, computed, onMounted } from 'vue';
import { usePokemon } from '@/composables/usePokemon';
import PokemonCard from '@/components/PokemonCard.vue';
import PokemonGrid from '@/components/PokemonGrid.vue';

const { pokemones, loading, error, fetchPokemones } = usePokemon();

const searchTerm = ref('');
const formSubmitted = ref(false);
const currentPokemonIndex = ref(-1);

onMounted(() => {
  fetchPokemones();
});

const filteredPokemones = computed(() => {
  if (!searchTerm.value) return [];
  
  const term = searchTerm.value.toLowerCase();
  return pokemones.value.filter(pokemon => 
    pokemon.name.toLowerCase().includes(term) || 
    pokemon.type.toLowerCase().includes(term)
  );
});

const validateForm = () => {
  formSubmitted.value = true;
  return searchTerm.value.trim() !== '';
};

const searchPokemon = () => {
  if (validateForm() && filteredPokemones.value.length > 0) {
    currentPokemonIndex.value = 0;
  }
};

const nextPokemon = () => {
  if (currentPokemonIndex.value < filteredPokemones.value.length - 1) {
    currentPokemonIndex.value++;
  } else {
    currentPokemonIndex.value = 0;
  }
};

const prevPokemon = () => {
  if (currentPokemonIndex.value > 0) {
    currentPokemonIndex.value--;
  } else {
    currentPokemonIndex.value = filteredPokemones.value.length - 1;
  }
};

const resetValidation = () => {
  formSubmitted.value = false;
};
</script>

<template>
  <div class="container-fluid my-5">
    <div class="row justify-content-center">
      <div class="col-12 col-xl-10">
        <div class="text-center mb-4">
          <h1 class="display-5 fw-bold text-primary">
            Buscador de Pokémones
          </h1>
          <p class="lead text-muted">Escribe el nombre o tipo del Pokemón que deseas encontrar</p>
        </div>

        <div class="search-container mb-5 p-4 bg-light rounded shadow-sm">
          <form @submit.prevent="searchPokemon" class="needs-validation" :class="{'was-validated': formSubmitted}" novalidate>
            <div class="input-group input-group-lg">
              <span class="input-group-text bg-primary text-white">
                <i class="bi bi-search"></i>
              </span>
              <input 
                type="text" 
                class="form-control" 
                placeholder="Escribe el nombre o tipo de Pokémon..." 
                v-model="searchTerm"
                @input="resetValidation"
                required
              >
              <button class="btn btn-primary" type="submit">
                Buscar <i class="bi bi-arrow-right"></i>
              </button>
            </div>
            <div class="invalid-feedback">
              Por favor ingresa un término de búsqueda
            </div>
          </form>
        </div>

        <div v-if="loading" class="text-center py-5">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Cargando...</span>
          </div>
          <p class="mt-3">Cargando Pokémones...</p>
        </div>

        <div v-if="error" class="alert alert-danger" role="alert">
          <i class="bi bi-exclamation-triangle-fill"></i> {{ error }}
          <button class="btn btn-sm btn-outline-danger ms-3" @click="fetchPokemones">Reintentar</button>
        </div>

        <div v-if="formSubmitted && filteredPokemones.length === 0 && searchTerm.trim() && !loading" 
             class="alert alert-danger alert-dismissible fade show" role="alert">
          <i class="bi bi-exclamation-triangle-fill"></i> No se encontraron Pokémones para "{{ searchTerm }}"
          <button type="button" class="btn-close" @click="searchTerm = ''; formSubmitted = false"></button>
        </div>

        <div v-if="currentPokemonIndex >= 0 && !loading" class="row justify-content-center">
          <div class="col-12 col-md-10 col-lg-8">
            <PokemonCard 
              :pokemon="filteredPokemones[currentPokemonIndex]"
              :show-navigation="filteredPokemones.length > 1"
              :current-index="currentPokemonIndex"
              :total="filteredPokemones.length"
              @prev="prevPokemon"
              @next="nextPokemon"
            />
          </div>
        </div>

        <div v-if="!searchTerm && !loading && pokemones.length > 0">
          <h3 class="mb-4 text-center">Pokémones Disponibles</h3>
          <PokemonGrid :pokemones="pokemones" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container-fluid {
  padding: 0 2rem;
}

.search-container {
  background-color: #f8f9fa;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
}

@media (min-width: 1200px) {
  .container-fluid {
    padding: 0 4rem;
  }
}

@media (min-width: 1400px) {
  .container-fluid {
    padding: 0 6rem;
  }
}
</style>