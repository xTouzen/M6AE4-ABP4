import { ref } from 'vue';
import { typeMap } from '@/utils/typeMap';
import { ClienteService } from '@/services/ClienteService';

export function usePokemon() {
  const pokemones = ref([]);
  const loading = ref(true);
  const error = ref(null);
  const selectedPokemon = ref(null);

  const fetchPokemones = async (limit = 200, offset = 0) => {
    try {
      loading.value = true;
      error.value = null;
      
      const data = await ClienteService.getPokemons(limit, offset);
      
      const pokemonDetails = await Promise.all(
        data.results.map(async (pokemon) => {
          try {
            const details = await ClienteService.getPokemonDetails(pokemon.name);
            
            const primaryType = details.types[0].type.name;
            const typeInSpanish = typeMap[primaryType] || primaryType;
            
            return {
              id: details.id,
              name: details.name,
              type: typeInSpanish,
              img: details.sprites.other['official-artwork'].front_default || 
                   details.sprites.front_default
            };
          } catch (err) {
            console.warn(`Error obteniendo detalles de ${pokemon.name}:`, err);
            return null;
          }
        })
      );
      
      pokemones.value = pokemonDetails.filter(pokemon => pokemon !== null);
      
    } catch (err) {
      error.value = 'Error al cargar los Pokémon. Intenta nuevamente.';
      console.error('Error fetching Pokémon:', err);
    } finally {
      loading.value = false;
    }
  };

  const fetchPokemonDetails = async (idOrName) => {
    try {
      loading.value = true;
      
      const details = await ClienteService.getPokemonDetails(idOrName);

      const primaryType = details.types[0].type.name;
      const typeInSpanish = typeMap[primaryType] || primaryType;

      const stats = details.stats.map(stat => ({
        name: stat.stat.name,
        value: stat.base_stat
      }));

      const abilities = details.abilities.map(ability => ability.ability.name);

      selectedPokemon.value = {
        id: details.id,
        name: details.name,
        type: typeInSpanish,
        img: details.sprites.other['official-artwork'].front_default || 
             details.sprites.front_default,
        stats,
        abilities,
        height: details.height / 10, 
        weight: details.weight / 10  
      };

      return selectedPokemon.value;
    } catch (err) {
      error.value = 'Error al cargar los detalles del Pokémon.';
      console.error('Error fetching Pokémon details:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    pokemones,
    loading,
    error,
    selectedPokemon,
    fetchPokemones,
    fetchPokemonDetails
  };
}