<script setup>
defineProps({
  pokemones: {
    type: Array,
    required: true
  }
});
</script>

<template>
  <div class="row">
    <div v-for="pokemon in pokemones" :key="pokemon.id" class="col-12 col-sm-6 col-md-4 col-lg-3 col-xl-2 mb-4">
      <div class="card h-100 pokemon-card text-center">
        <img :src="pokemon.img" class="card-img-top px-3 pt-3" 
             :alt="pokemon.name" style="height: 120px; object-fit: contain;">
        <div class="card-body">
          <h5 class="card-title text-capitalize">{{ pokemon.name }}</h5>
          <span class="badge type-badge" :class="pokemon.type.toLowerCase()">
            {{ pokemon.type }}
          </span>
        </div>
        <div class="card-footer bg-white">
          <small class="text-muted">#{{ String(pokemon.id).padStart(3, '0') }}</small>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pokemon-card {
  transition: transform 0.3s ease;
}
.pokemon-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
}
.type-badge {
  font-size: 0.8rem;
  padding: 0.4em 0.6em;
}
</style>