<script setup>
defineProps({
  pokemon: {
    type: Object,
    required: true
  },
  showNavigation: {
    type: Boolean,
    default: false
  },
  currentIndex: {
    type: Number,
    default: 0
  },
  total: {
    type: Number,
    default: 0
  }
});

const emit = defineEmits(['prev', 'next']);
</script>

<template>
  <div class="card pokemon-card mb-4 shadow">
    <div class="card-header bg-white text-center">
      <h3 class="card-title mb-0 text-capitalize">{{ pokemon.name }}</h3>
      <span class="text-muted">#{{ String(pokemon.id).padStart(3, '0') }}</span>
    </div>
    <div class="card-body text-center">
      <img :src="pokemon.img" 
           :alt="pokemon.name" 
           class="pokemon-img img-fluid">
      
      <div class="mb-3">
        <span class="badge type-badge fw-normal" 
              :class="pokemon.type.toLowerCase()">
          {{ pokemon.type }}
        </span>
      </div>
      
      <div v-if="showNavigation" class="d-grid gap-2 d-md-flex justify-content-md-center">
        <button class="btn btn-outline-primary" @click="$emit('prev')">
          <i class="bi bi-arrow-left-circle"></i> Anterior
        </button>
        <span class="px-2 py-2"> 
          {{ currentIndex + 1 }} de {{ total }}
        </span>
        <button class="btn btn-outline-primary" @click="$emit('next')">
          Siguiente <i class="bi bi-arrow-right-circle"></i>
        </button>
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
.pokemon-img {
  height: 200px;
  object-fit: contain;
  padding: 20px;
}
</style>