import './bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../css/app.scss';
import { createApp } from 'vue';
import ButtonAdd from './components/ButtonAddPin.vue';
import Modal from './components/Modal.vue';
import InputField from './components/InputField.vue';
import GalleryCards from './components/GalleryCards.vue';
import PixiJsTest from './components/PixiJsTest.vue';
import ButtonAddBoard from './components/ButtonAddBoard.vue';
import Pinboard from './components/Pinboard.vue';

const app = createApp({});


app.component('ButtonAddPin', ButtonAdd);
app.component('Modal', Modal);
app.component('InputField', InputField);
app.component('GalleryCards', GalleryCards)
app.component('Pixijs', PixiJsTest)
app.component('ButtonAddBoard', ButtonAddBoard);
app.component('Pinboard', Pinboard);

app.mount('#app');