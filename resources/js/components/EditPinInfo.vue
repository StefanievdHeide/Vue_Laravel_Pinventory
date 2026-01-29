<script setup lang="ts">
    import { onMounted, ref, watch } from 'vue';
    import Modal from './Modal.vue';

    import InputField from './InputField.vue';
    import type { Igenres } from '../interfaces';
    import MultipleSelector from './MultipleSelector.vue';
    import FileInput from './FileInput.vue';

    import { uploadImageToCloudinary } from '../uploadimage';
    
    import { collection, getDocs, getFirestore, doc, deleteField, setDoc } from 'firebase/firestore'
    import { db, storage } from '../firebaseconfig'
    import app from "../firebaseconfig.js";

    const database = getFirestore(app);

    const props = defineProps<{
        isVisible: boolean,
        selectedPin: any | null
    }>();

    const localPin = ref<any>(null);

    watch(
        () => props.selectedPin,
            (newVal) => {
                if (newVal) {
                // Deep clone so edits don't mutate the original!
                localPin.value = JSON.parse(JSON.stringify(newVal));
                }
            },
            { immediate: true }
    );

    const genreArray = ref<Igenres[]>([
        {label: 'Music', value: 'Music'},
        {label: 'Film', value: 'Film'},
        {label: 'Video Game', value: 'Video Game'},
        {label: 'Entertainment', value: 'Entertainment'},
        {label: 'Food', value: 'Food'},
        {label: 'Animal', value: 'Animal'},
    ]);

    const selectedImage = ref<File | null>(null);

    const imagePreviewUrl = ref<string | null>(null);

    const handleImageSelected = (file: File) => {
        selectedImage.value = file;
        // console.log('Image selected:', file);
    };

    const handleImageCreation = (imageURL: string) => {
        imagePreviewUrl.value = imageURL;
        // console.log(imageURL);
    };

    const emit = defineEmits(["close"]);

    function closeModal() {
        emit("close");
        console.log(localPin.value)
    }

    async function saveUpdate () {

        const dataID = localPin.value.id;

        const updatedSaveData: Record<string, any> = {
            Title: localPin.value.Title,
            Description: localPin.value.Description,
            genre: localPin.value.genre,
            imageUrl: localPin.value.imageUrl, 
        }

        if (localPin.value.genre === 'Video Game') {
            updatedSaveData['Video Game'] = localPin.value['Video Game'];
            updatedSaveData['Band/Artist'] = deleteField();
        }

        if (localPin.value.genre === 'Music') {
            updatedSaveData['Band/Artist'] = localPin.value['Band/Artist'];
            updatedSaveData['Video Game'] = deleteField();
        }

        const pinRef = doc(db, 'pins', dataID);

        await setDoc(doc(db, 'pins', dataID), updatedSaveData, { merge: true });

        closeModal()

    }



</script>

<template>
    <Modal :isVisible="props.isVisible">
        <template #header>
            <h2 class="text-center">{{ localPin.Title }}</h2>
        </template>

        <template #body>
            <div class="text-center mb-3">
                <div v-if="localPin.imageUrl">
                    <img :src="localPin.imageUrl" class="col-md-5 mb-3 rounded img-thumbnail" />
                </div>

                <FileInput @image-selected="handleImageSelected" @image-url="handleImageCreation"/>

                <InputField v-model="localPin.Title"  :options="[{label: 'Title', value: localPin.Title}]"/>

                <InputField v-model="localPin.Description"  :options="[{label: 'Description', value: localPin.Title}]"/>

                <MultipleSelector v-model="localPin.genre" :genres="genreArray"/>

                <div v-if="localPin.genre === 'Video Game' " class="text-center mb-3">
                    <InputField v-model="localPin['Video Game']"  :options="[{label: 'Video Game', value: localPin['Video Game']}]"/>
                </div>

                <div v-if="localPin.genre === 'Music' " class="text-center mb-3">
                    <InputField v-model="localPin['Band/Artist']"  :options="[{label: 'Band/Artist', value: localPin['Band/Artist']}]"/>               
                </div>

            </div>
        </template>

        <template #footer>
            <button @click="saveUpdate">Save</button>
            <button @click="closeModal">Close</button>
        </template>
    </Modal>
</template>

<style scoped lang="scss">
@use '../../css/base.scss' as base;
@use '../../css/app.scss';


</style>