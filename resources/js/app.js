import './bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../css/app.scss';
import { createApp } from 'vue';
import ButtonAdd from './components/ButtonAddPin.vue';
import Modal from './components/Modal.vue';
import InputField from './components/InputField.vue';
import GalleryCards from './components/GalleryCards.vue';
import PinGenerator from './components/PinGenerator.vue';
import ButtonAddBoard from './components/ButtonAddBoard.vue';
import Pinboards from './components/PinboardsView.vue';
import ButtonClearStorage from './components/ButtonClearStorage.vue';
import CreatePinboard from './components/CreatePinboard.vue';

const app = createApp({});


app.component('ButtonAddPin', ButtonAdd);
app.component('Modal', Modal);
app.component('InputField', InputField);
app.component('GalleryCards', GalleryCards)
app.component('PinGenerator', PinGenerator)
app.component('ButtonAddBoard', ButtonAddBoard);
app.component('PinboardView', Pinboards);
app.component('ButtonClearStorage', ButtonClearStorage);
app.component('CreatePinboard', CreatePinboard);

app.mount('#app');