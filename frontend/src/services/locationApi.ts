import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export interface Country {
  countryId: number;
  name: string;
  code: string;
}

export interface State {
  stateId: number;
  name: string;
  code: string;
  countryId: number;
}

export interface City {
  cityId: number;
  name: string;
  stateId: number;
}

export const locationApi = {
  getCountries: async (): Promise<Country[]> => {
    const response = await axios.get(`${API_BASE_URL}/Location/countries`);
    return response.data;
  },

  getStates: async (countryId: number): Promise<State[]> => {
    const response = await axios.get(`${API_BASE_URL}/Location/states/${countryId}`);
    return response.data;
  },

  getCities: async (stateId: number): Promise<City[]> => {
    const response = await axios.get(`${API_BASE_URL}/Location/cities/${stateId}`);
    return response.data;
  },
};
