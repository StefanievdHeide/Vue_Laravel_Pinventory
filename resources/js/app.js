import './bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../css/app.scss';
import { createApp } from 'vue';
import ButtonAdd from './components/ButtonAddPin.vue';
import Modal from './components/Modal.vue';
import InputField from './components/InputField.vue';
import GalleryCards from './components/GalleryCards.vue';
import PinGenerator from './components/PinGenerator.vue';

const app = createApp({});


app.component('ButtonAdd', ButtonAdd);
app.component('Modal', Modal);
app.component('InputField', InputField);
app.component('GalleryCards', GalleryCards)
app.component('PinGenerator', PinGenerator)

app.mount('#app');