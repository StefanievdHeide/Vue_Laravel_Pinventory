<script setup lang="ts">
    import { onMounted, onUnmounted, ref } from 'vue';
    import Modal from './Modal.vue';
    import { getFirestore, collection, onSnapshot, doc, deleteDoc } from 'firebase/firestore';
    import app from "../firebaseconfig.js";
    import EditPinInfo from './EditPinInfo.vue';

    const isModalVisible = ref(false);
    const isEditMode = ref(false);

    const db = getFirestore(app);

    const pins = ref<Array<any>>([]);
    const selectedPin = ref<any>(null);

    function openModal(pin: any) {
        selectedPin.value = pin;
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
    let unsubscribe: (() => void) | null = null

    function loadingPins() {
        unsubscribe = onSnapshot(collection(db, 'pins'), (snapshot) => {
            pins.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data()}))

            console.log(pins)
        })
    }
    
    onMounted(loadingPins);

    function closeModal() {
        isModalVisible.value = false;
    }

    async function deletePin() {
        const pinID = selectedPin.value.id;

        await deleteDoc(doc(db, "pins", pinID));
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
            <button @click="openEdit">Edit</button>
            <button @click="deletePin">Delete</button>
            <button @click="closeModal">Close</button>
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