<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { getFirestore, collection, onSnapshot, doc, deleteDoc } from 'firebase/firestore';
import app from "../firebaseconfig.js";
import Pin from './pin.vue';

const db = getFirestore(app);
let unsubscribe: (() => void) | null = null
const pins = ref<Array<any>>([]);
const draggedPin = ref<any>(null);
const isModalVisible = ref(false);
const boardPins = ref<any[]>([]);

const selectedPin = ref<any>(null);

function openModal(pin: any) {
    selectedPin.value = pin;
    isModalVisible.value = true;
}

function closeModal() {
    isModalVisible.value = false;
}

function loadingPins() {
    unsubscribe = onSnapshot(collection(db, 'pins'), (snapshot) => {
        pins.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data()}))
    })
}
    
onMounted(loadingPins);

function startDrag(pin: any) {
    draggedPin.value = pin
}

function dropToBoard() {
    if (!draggedPin.value) return

    if (!boardPins.value.some(p => p.id === draggedPin.value.id)) {
        boardPins.value.push(draggedPin.value);
        pins.value = pins.value.filter(
            p => p.id !== draggedPin.value.id
        )
    }

    draggedPin.value = null
}

function dropToPool() {

    if (!pins.value.some(p => p.id === draggedPin.value.id)) {
        pins.value.push(draggedPin.value);
        boardPins.value = boardPins.value.filter(
            p => p.id !== draggedPin.value.id
        )

    }

    draggedPin.value = null
}

</script>

<template>

  <div class="pinboard">
    <div class="pinboard__title">test</div>

    <div class="dropField row justify-content-center">
        <div class="dropField pinboard__content justify-content-center border border-warning"
            @drop="dropToBoard"
            @dragover.prevent
        >
        
            <Pin
                v-for="pin in boardPins"
                :key="pin.id"
                :ImgSrc="pin.imageUrl"
                draggable="true"
                @dragstart="startDrag(pin)"
                @click="openModal(pin)"
            />
        </div>        
    </div>

    <Modal :isVisible="isModalVisible">
    
        <template #header>
            <h2 class="text-center">{{ selectedPin?.Title }}</h2>
        </template>

        <template #body>

            <div class="text-center mb-3">
            
                <img :src="selectedPin.imageUrl" alt="Image preview" class="col-md-5 mb-3 rounded img-thumbnail"/>
            
                <p>Description:<br>{{ selectedPin.Description }}</p>

                <p>Genre: {{ selectedPin.genre }}</p>

                <div v-if="selectedPin.genre === 'Video Game' " class="text-center mb-3">
                    <p>Video Game: {{ selectedPin['Video Game'] }}</p>
                </div>

                <div v-if="selectedPin.genre === 'Music' " class="text-center mb-3">
                    <p>Band/Artist: {{ selectedPin['Band/Artist'] }}</p>
                </div>

            </div>
        </template>

        <template #footer>
            <button @click="closeModal">Close</button>
        </template>
    </Modal>

  </div>

  <div class="dragDiv d-flex align-items-center"
    @drop="dropToPool"
    @dragover.prevent
  >
    <Pin
        v-for="pin in pins"
        :key="pin.id"
        :ImgSrc="pin.imageUrl"
        draggable="true"
        @dragstart="startDrag(pin)"
        />
  </div>


</template>

<style lang="scss">

@use '../../css/app.scss';

body {
    padding-bottom: 200px;
}

</style>
