import { createApp } from 'vue';
import App from './App.vue';

import PrimeVue from 'primevue/config';
import AutoComplete from 'primevue/autocomplete';

import Aura from '@primeuix/themes/aura';
import 'primeicons/primeicons.css';
import './style.css';

const app = createApp(App);

app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            darkModeSelector: '.my-app-dark',
        }
    }
});

app.component('AutoComplete', AutoComplete);
app.mount('#app');