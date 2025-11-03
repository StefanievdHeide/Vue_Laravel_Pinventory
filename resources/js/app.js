import './bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { createApp } from 'vue';
import ButtonAdd from './components/ButtonAddPin.vue';
import Modal from './components/Modal.vue';

const app = createApp({});


app.component('ButtonAdd', ButtonAdd);
app.component('Modal', Modal);

app.mount('#app');