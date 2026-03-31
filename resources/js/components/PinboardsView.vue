<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { getFirestore, collection, onSnapshot, doc, deleteDoc } from 'firebase/firestore';
import app from "../firebaseconfig.js";
import Pinboard from './Pinboard.vue';
import Button from './Button.vue';
import { IPinBoard } from '../interfaces.js';
import { pins, loadPins, loadBoards, boards } from '../localstorageservice.js';

// const db = getFirestore(app);

const pinboards = ref<Array<any>>([]);
const isModalVisible = ref(false);
const selectedPin = ref<any>(null);
const modalMode = ref<'checkpin' | 'deleteboard'>('checkpin');
const selectedBoard = ref<IPinBoard | null>(null);

//let unsubscribe: (() => void) | null = null

function generateId() {
    let generation = Date.now().toString(36) + Math.random().toString(36).substring(2, 11);
    let ch = "b"
    let string = ch + generation
    return string
  } 

function loadingPins() {
    loadPins
    loadBoards
    console.log("Loaded pins:", pins.value);
    pinboards.value = boards.value.map(doc => ({ id: doc.id, ...doc.pinsOnBoard}))
    generateId()
    console.log(pinboards.value)
    
    // unsubscribe = onSnapshot(collection(db, 'boards'), (snapshot) => {
    //     pinboards.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data()}))
    // })
}
    
onMounted(loadingPins);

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


async function deletePinBoard() {
    if (!selectedBoard.value) return;

    const boardID = selectedBoard.value.id;

    // await deleteDoc(doc(db, "boards", boardID));
    closeModal();
}

</script>

<template>

    <div class="col-md-12 d-flex align-items-center flex-column">

        <Pinboard
            v-for="board in pinboards"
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
