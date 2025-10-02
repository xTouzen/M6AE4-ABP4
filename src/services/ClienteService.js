import axiosInstance from '@/lib/axios';

export const ClienteService = {
  /**
   * @param {number} limit 
   * @param {number} offset 
   * @returns {Promise} 
   */
  async getPokemons(limit = 200, offset = 0) {
    try {
      const response = await axiosInstance.get(`pokemon?limit=${limit}&offset=${offset}`);
      return response.data;
    } catch (error) {
      throw new Error(`Error al obtener la lista de Pokémon: ${error.message}`);
    }
  },

  /**
   * @param {string|number} idOrName 
   * @returns {Promise} 
   */
  async getPokemonDetails(idOrName) {
    try {
      const response = await axiosInstance.get(`pokemon/${idOrName}`);
      return response.data;
    } catch (error) {
      throw new Error(`Error al obtener detalles del Pokémon: ${error.message}`);
    }
  },

  /**
   * @param {string|number} idOrName 
   * @returns {Promise} 
   */
  async getPokemonSpecies(idOrName) {
    try {
      const response = await axiosInstance.get(`pokemon-species/${idOrName}`);
      return response.data;
    } catch (error) {
      throw new Error(`Error al obtener especie del Pokémon: ${error.message}`);
    }
  },

  /**
   * @param {Array} ids 
   * @returns {Promise} 
   */
  async getMultiplePokemons(ids) {
    try {
      const requests = ids.map(id => this.getPokemonDetails(id));
      return await Promise.all(requests);
    } catch (error) {
      throw new Error(`Error al obtener múltiples Pokémon: ${error.message}`);
    }
  }
};