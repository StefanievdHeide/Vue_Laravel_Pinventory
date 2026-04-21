<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { getFirestore, collection, onSnapshot, doc, addDoc } from 'firebase/firestore';
import app from "../firebaseconfig.js";
import Pin from './pin.vue';
import Button from './Button.vue';
import Pinboard from './Pinboard.vue';
import { IPinBoard } from '../interfaces.js';
import { pins, saveBoard } from '../localstorageservice.js';
import { activeBoard, clearBoard } from '../pinboardStore'

const pinPool = ref<Array<any>>([]);
const draggedPin = ref<any>(null);
const isModalVisible = ref(false);
const boardPins = ref<any[]>([]);
const board = activeBoard
const showBoard = ref(false)
const selectedPin = ref<any>(null);

function openModal(pin: any) {
    selectedPin.value = pin;
    isModalVisible.value = true;
}

function closeModal() {
    isModalVisible.value = false;
}

function loadingPins() {
    pinPool.value = [...pins.value]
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
    if (!board.value) return

    const saveData = {
        id: board.value.id,
        boardTitle: board.value.title,
        pinsOnBoard: boardPins.value.map(pin => ({ ...pin }))
    }
    saveBoard(saveData)
    clearBoard()
    boardPins.value = [] 
    pinPool.value = [...pins.value]
}

function closePBCreation() {
    clearBoard()
    showBoard.value = false // hide component
}

</script>

<template >
    <div v-if="board" class="row align-items-center">
        
        <div class="col-md-2 d-flex justify-content-end align-items-center">
            <button class="p-2 buttonAdd me-2" @click="getData">
                <i class="icon__primary bi bi-floppy-fill display-2"></i>
            </button>
        </div>

        <div class="col-md-8 d-flex justify-content-center">

            <Pinboard
                :pins="boardPins"
                :draggable="true"
                @pinDragStart="startDrag"
                @pinClick="openModal"
                @drop="dropToBoard"
            >
                <template #title>
                    {{ board?.title }}
                </template>
            </Pinboard>

        </div>
    
        <div class="col-md-2 d-flex justify-content-start align-items-center">
            <button class="p-2 buttonAdd ml-2" @click="closePBCreation">
                <i class="icon__primary bi bi-x display-2"></i>
            </button>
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
            <div class="d-flex justify-content-center">
                <button @click="closeModal">Close</button>
            </div>
            
        </template>
    </Modal>

    <div class="d-flex justify-content-center">
        <div v-if="board" class="dragDiv align-items-center"
            @drop="dropToPool"
            @dragover.prevent
        >

            <Pin
                v-for="pin in pinPool"
                :key="pin.id"
                :ImgSrc="pin.imageUrl"
                draggable="true"
                @dragstart="startDrag(pin)"
            />
        </div>

    </div>

</template>

<style lang="scss">

@use '../../css/app.scss';

</style>
