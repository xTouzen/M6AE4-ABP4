import { ref } from 'vue';
import { typeMap } from '@/utils/typeMap';

export function usePokemon() {
  const pokemones = ref([]);
  const loading = ref(true);
  const error = ref(null);

  const fetchPokemones = async (limit = 200, offset = 0) => {
    try {
      loading.value = true;
      error.value = null;
      
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
      const data = await response.json();
      
      const pokemonDetails = await Promise.all(
        data.results.map(async (pokemon) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          
          const primaryType = details.types[0].type.name;
          const typeInSpanish = typeMap[primaryType] || primaryType;
          
          return {
            id: details.id,
            name: details.name,
            type: typeInSpanish,
            img: details.sprites.other['official-artwork'].front_default || 
                 details.sprites.front_default
          };
        })
      );
      
      pokemones.value = pokemonDetails;
    } catch (err) {
      error.value = 'Error al cargar los Pokémon. Intenta nuevamente.';
      console.error('Error fetching Pokémon:', err);
    } finally {
      loading.value = false;
    }
  };

  return {
    pokemones,
    loading,
    error,
    fetchPokemones
  };
}