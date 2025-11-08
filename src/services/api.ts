import axios from 'axios';
import { Anime, ApiResponse } from '../types';

const BASE_URL = 'https://api.example.com/anime'; // Replace with actual API endpoint

const animeAPI = {
  searchAnime: async (query: string): Promise<ApiResponse<Anime[]>> => {
    const response = await axios.get(`${BASE_URL}/search`, {
      params: { q: query },
    });
    return response.data;
  },

  getAnimeDetails: async (id: number): Promise<ApiResponse<Anime>> => {
    const response = await axios.get(`${BASE_URL}/${id}`);
    return response.data;
  },
};

export default animeAPI;