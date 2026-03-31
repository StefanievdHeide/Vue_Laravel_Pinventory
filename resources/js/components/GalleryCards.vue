<script setup lang="ts">
    import { onMounted, onUnmounted, ref } from 'vue';
    import Modal from './Modal.vue';
    import { getFirestore, collection, onSnapshot, doc, deleteDoc } from 'firebase/firestore';
    import EditPinInfo from './EditPinInfo.vue';
    import { pins } from '../localstorageservice.js';

    const isModalVisible = ref(false);
    const isEditMode = ref(false);

    const selectedPin = ref<any>(null);
    const modalMode = ref<'checkpin' | 'deletepin'>('checkpin');

    function openModal(pin: any) {
        console.log("Loaded pins:", pins.value);
        selectedPin.value = pin;
        modalMode.value = 'checkpin'
        isModalVisible.value = true;
    }

    // Open edit modal
    function openEdit() {
        isModalVisible.value = false; // close details modal
        isEditMode.value = true;      // open edit modal
    }

    function closeEdit() {
        isEditMode.value = false;
    }   

    onMounted(() => {
        console.log("Loaded pins:", pins.value);
    });

    function closeModal() {
        isModalVisible.value = false;
    }

    function deletePinModal() {
        modalMode.value = 'deletepin'
    }

    async function deletePin() {
        const pinID = selectedPin.value.id;

        console.log(selectedPin);

        // await deleteDoc(doc(db, "pins", pinID));
        closeModal();
    }

</script>

<template>

    <div id="pins-gallery">
        <div
            v-for="pin in pins"
            :key="pin.id"
            class="gallerycard"
            @click="openModal(pin)"
        >
        <img class="gallerycard__img" :src="pin.imageUrl" :alt="pin.Title">
        <div class="gallerycard__title">{{ pin.Title }}</div>
    </div>

    <Modal :isVisible="isModalVisible">
    
        <template #header>
            <h2 class="text-center">{{ modalMode === 'checkpin' ? selectedPin?.Title :  'Delete Pin?'}}</h2>
        </template>

        <template #body>

            <div v-if="modalMode === 'checkpin'" class="text-center mb-3">
            
                <img :src="selectedPin.imageUrl" alt="Image preview" class="col-md-5 mb-3 rounded img-thumbnail"/>
            
                <p>Description:<br>{{ selectedPin.Description }}</p>{{ selectedPin }}

                <p>Genre: {{ selectedPin.genre }}</p>

                <div v-if="selectedPin.genre === 'Video Game' " class="text-center mb-3">
                    <p>Video Game: {{ selectedPin['Video Game'] }}</p>
                </div>

                <div v-if="selectedPin.genre === 'Music' " class="text-center mb-3">
                    <p>Band/Artist: {{ selectedPin['Band/Artist'] }}</p>
                </div>

            </div>

            <div v-if="modalMode === 'deletepin'" class="text-center mb-3">
                <p>Are you sure you want to delete: <br> {{ selectedPin?.Title }}</p>
            </div>

        </template>

        <template #footer>
            <button 
                v-if="modalMode === 'checkpin'"  
                @click="openEdit">Edit</button>
            <button 
                v-if="modalMode === 'checkpin'" 
                @click="deletePinModal">Delete</button>
            <button 
                v-if="modalMode === 'deletepin'" 
                @click="deletePin">
                Delete
            </button>
            <button @click="closeModal">{{ modalMode === 'checkpin' ? 'Close' :  'Cancel' }}</button>
        </template>
    </Modal>

    <EditPinInfo
        :isVisible="isEditMode"
        :selectedPin="selectedPin"
        @close="closeEdit"
    />
        
  </div>
  
</template>

<style scoped lang="scss">
@use '../../css/base.scss' as base;
@use '../../css/app.scss';


</style>