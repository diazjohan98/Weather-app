import axios from 'axios';

let cityCache: { label: string; value: string }[] | null = null;

export const getAllCities = async (): Promise<{ label: string; value: string }[]> => {
  if (cityCache) {
    console.log('📦 Usando cache de ciudades');
    return cityCache;
  }

  console.log('Consultando API de ciudades...');
  const response = await axios.get('https://countriesnow.space/api/v0.1/countries');
  const countries = response.data.data;

  const allCities: { label: string; value: string }[] = [];

  countries.forEach((country: any) => {
    country.cities.forEach((city: string) => {
      allCities.push({
        label: `${city}, ${country.country}`,
        value: city,
      });
    });
  });

  // Guardamos en cache
  cityCache = allCities;

  return allCities;
};