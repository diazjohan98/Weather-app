<template>
  <div>
    <h1>Busca tu ciudad y averigua el clima</h1>
    <div class="tw-w-full tw-max-w-md">
      <AutoComplete
        v-model="selectedCity"
        :suggestions="filteredCities"
        @complete="searchCities"
        @item-select="handleSelect"
        optionLabel="label"
        placeholder="Search for city"
        class="tw-w-full tw-text-lg tw-p-inputtext-lg"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { getAllCities } from "../services/cityService";
import { getWeatherByCity } from "../services/weatherService";

const emit = defineEmits(["weather-data"]);

const selectedCity = ref(null);
const filteredCities = ref([]);
const allCities = ref<{ label: string; value: string }[]>([]);

const searchCities = (event: any) => {
  const query = event.query.toLowerCase();
  filteredCities.value = allCities.value.filter((item) =>
    item.label.toLowerCase().startsWith(query)
  );
};

const handleSelect = async () => {
  if (!selectedCity.value) return;
  const weather = await getWeatherByCity(selectedCity.value.value);
  emit("weather-data", weather);
};

onMounted(async () => {
  allCities.value = await getAllCities();
});
</script>
