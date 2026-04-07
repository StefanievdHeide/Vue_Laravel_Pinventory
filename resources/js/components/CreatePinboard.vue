<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { getFirestore, collection, onSnapshot, doc, addDoc } from 'firebase/firestore';
import app from "../firebaseconfig.js";
import Pin from './pin.vue';
import Button from './Button.vue';
import Pinboard from './Pinboard.vue';
import { IPinBoard } from '../interfaces.js';
import { pins, saveBoard } from '../localstorageservice.js';

const props = defineProps<{
    id: string
    title: string
}>()

const emit = defineEmits<{ 
    (e: 'savedBoard', data: IPinBoard): void 
    (e: 'closeCreate'): void
}>()

//const db = getFirestore(app);
//let unsubscribe: (() => void) | null = null
const pinPool = ref<Array<any>>([]);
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
    // unsubscribe = onSnapshot(collection(db, 'pins'), (snapshot) => {
    //     pins.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data()}))
    // })

    console.log("Loaded pins:", pins.value);


}
    
onMounted(loadingPins);

function startDrag(pin: any) {
    draggedPin.value = pin
}

function dropToBoard() {
    if (!draggedPin.value) return

    if (!boardPins.value.some(p => p.id === draggedPin.value.id)) {
        boardPins.value.push(draggedPin.value);
        pinPool.value = pinPool.value.filter(
            p => p.id !== draggedPin.value.id
        )
    }

    draggedPin.value = null
}

function dropToPool() {

    if (!pinPool.value.some(p => p.id === draggedPin.value.id)) {
        pinPool.value.push(draggedPin.value);
        boardPins.value = boardPins.value.filter(
            p => p.id !== draggedPin.value.id
        )
    }

    draggedPin.value = null
}

function getData() {

    const saveData = {
        id: props.id,
        boardTitle: props.title,
        pinsOnBoard: boardPins.value.map(pin => ({ ...pin }))
    }
    console.log(saveData);
    saveBoard(saveData)
    emit('savedBoard', saveData)
    boardPins.value = [] 
}


function closePBCreation() {
    emit('closeCreate');
}

function saveBoardToFirebase(saveData: IPinBoard) {

    if (!saveData) {
      console.error("No data to be saved!");
      return;
    }

    console.log(saveData)
    
    // Save data in Firestore
    // await addDoc(collection(db, "boards"), {
    //     boardTitle: props.title,
    //     pinsOnBoard: boardPins.value.map(pin => ({ ...pin }))
    // });

    boardPins.value = [] 
  }

</script>

<template>
    <div class="row d-flex align-items-center">

        <div class="col-md-10 d-flex justify-content-center">

            <Pinboard
                :pins="boardPins"
                :draggable="true"
                @pinDragStart="startDrag"
                @pinClick="openModal"
                @drop="dropToBoard"
            >
                <template #title>
                    {{ props.title }}
                </template>
            </Pinboard>

        </div>
    
        <div class="col-md-2 d-flex justify-content-around flex-column">
            <Button :icon="'-floppy-fill'" :size="'secondary'" @click="getData"></Button>
            <Button :icon="'-x'" :size="'secondary'" @click="closePBCreation"></Button>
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
