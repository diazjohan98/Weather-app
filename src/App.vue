<template>
  <main class="min-h-screen bg-blue-50 flex flex-col items-center gap-10 p-6">

    <!-- 🔍 Buscador -->
    <CitySearch @weather-data="weather = $event" />

    <!-- 🌤 Tarjeta resultado de búsqueda -->
    <div v-if="weather?.main" class="bg-white shadow-md p-6 rounded-lg text-center w-80">
      <h2 class="text-xl font-bold mb-2">{{ weather.name }}, {{ weather.sys.country }}</h2>
      <p class="text-lg">🌡 {{ weather.main.temp }}°C</p>
      <p class="capitalize">{{ weather.weather[0].description }}</p>
      <img
        class="mx-auto"
        :src="`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`"
        alt="weather icon"
      />
    </div>

    <!-- 🌍 Tarjetas de ciudades populares -->
    <section class="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
      <div
        v-for="city in citiesWeather"
        :key="city.id"
        class="bg-white shadow-md p-4 rounded text-center"
      >
        <h2 class="text-lg font-bold mb-1">{{ city.name }}, {{ city.sys.country }}</h2>
        <p class="text-sm">🌡 {{ city.main.temp }}°C</p>
        <p class="text-sm capitalize">{{ city.weather[0].description }}</p>
        <img
          class="mx-auto mt-2"
          :src="`https://openweathermap.org/img/wn/${city.weather[0].icon}@2x.png`"
          alt="icon"
        />
      </div>
    </section>

  </main>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';
import CitySearch from './components/CitySearch.vue';

const weather = ref(null);
const citiesWeather = ref<any[]>([]);
const API_KEY = import.meta.env.VITE_API_KEY;

// 🌍 Ciudades populares
const cities = ['Bogota', 'Madrid', 'New York', 'Tokyo', 'London', 'Buenos Aires', 'Miami', 'Paris', 'Berlin', 'Rome', 'Ciudad de Mexico', 'Sao Paulo'];

const fetchPopularCities = async () => {
  const results = await Promise.allSettled(
    cities.map((city) =>
      axios.get('https://api.openweathermap.org/data/2.5/weather', {
        params: {
          q: city,
          appid: API_KEY,
          units: 'metric',
        },
      })
    )
  );

  citiesWeather.value = results
    .filter((res) => res.status === 'fulfilled')
    .map((res: any) => res.value.data);
};

onMounted(fetchPopularCities);
</script>
