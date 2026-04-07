<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { getFirestore, collection, onSnapshot, doc, deleteDoc } from 'firebase/firestore';
import app from "../firebaseconfig.js";
import Pinboard from './Pinboard.vue';
import Button from './Button.vue';
import { IPinBoard } from '../interfaces.js';
import { pins, loadPins, loadBoards, boards, deleteBoard } from '../localstorageservice.js';

const isModalVisible = ref(false);
const selectedPin = ref<any>(null);
const modalMode = ref<'checkpin' | 'deleteboard'>('checkpin');
const selectedBoard = ref<IPinBoard | null>(null);

function loadingPins() {
    loadPins
    loadBoards
    console.log("Loaded boards:", boards.value);
}

onMounted(() => {
    console.log("Loaded pins:", boards.value);
    loadingPins
});

function openModal(pin: any) {
    selectedPin.value = pin;
    modalMode.value = 'checkpin';
    isModalVisible.value = true;
}

function closeModal() {
    isModalVisible.value = false;
}

function deleteBoardModal(board: IPinBoard) {
    selectedBoard.value = board;
    modalMode.value = 'deleteboard';
    isModalVisible.value = true;
}


function deletePinBoard() {
    if (!selectedBoard.value) return;

    const boardID = selectedBoard.value.id;

    console.log("pinboardsview" ,boardID)

    console.log("pinboardview", pins);
    deleteBoard(boardID);
    // await deleteDoc(doc(db, "boards", boardID));
    closeModal();
}

</script>

<template>

    <div class="col-md-12 d-flex align-items-center flex-column">

        <Pinboard
            v-for="board in boards"
            :pins="board.pinsOnBoard"
            :key="board.id"
            :draggable="false"
            @pinClick="openModal"
        >
            <template #title>
               {{ board.boardTitle }}
                <Button  :icon-size="'small'" :icon="'-x'" :size="'tiny'" :eclass="'text-end'" @click="deleteBoardModal(board)"></Button>
            </template>
        </Pinboard>
        
    </div>

    <Modal :isVisible="isModalVisible">
    
        <template #header>
            <h2 class="text-center">{{ modalMode === 'checkpin' ? selectedPin?.Title :  'Delete Board?'}}</h2>
        </template>

        <template #body>

            <div v-if="modalMode === 'checkpin'" class="text-center mb-3">
            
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
            
            <div v-if="modalMode === 'deleteboard'" class="text-center mb-3">
                <p>Are you sure you want to delete: <br> {{ selectedBoard?.boardTitle }}</p>
            </div>
        </template>

        <template #footer>
            <button 
                v-if="modalMode === 'deleteboard'" 
                @click="deletePinBoard">
                Delete
            </button>

            <button @click="closeModal">{{ modalMode === 'checkpin' ? 'Close' :  'Cancel' }}</button>
        </template>
    </Modal>


</template>

<style lang="scss">

@use '../../css/app.scss';

body {
    padding-bottom: 200px;
}

</style>
