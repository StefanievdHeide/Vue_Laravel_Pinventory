<script setup lang="ts">
  import { computed, ref } from 'vue';
  import Modal from './Modal.vue';
  import InputField from './InputField.vue';
  import type { Igenres } from '../interfaces';
  import type { Iinputarray } from '../interfaces';
  import MultipleSelector from './MultipleSelector.vue';
  import FileInput from './FileInput.vue';
  import { loadLocalStorage } from '../localstorageconnection';

  import { uploadImageToCloudinary } from '../uploadimage';

  import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage'
  import { collection, addDoc } from 'firebase/firestore'
  import { db, storage } from '../firebaseconfig'

  const localStorageData = loadLocalStorage();

  const isModalVisible = ref(false);

  const imagePreviewUrl = ref<string | null>(null);

  // Image file to save
  const selectedImage = ref<File | null>(null);

  function openModal() {
    isModalVisible.value = true;
  }

  function closeModal() {
    isModalVisible.value = false;
  }

  const textInputArray = ref<Iinputarray[]>([
    {label: 'Name', value: ''},
    {label: 'Description', value: ''},
    {label: 'Band/Artist', value: ''},
    {label: 'Video Game', value: ''},
  ]);

  const genreArray = ref<Igenres[]>([
    {label: 'Music', value: 'Music'},
    {label: 'Film', value: 'Film'},
    {label: 'Video Game', value: 'Video Game'},
    {label: 'Entertainment', value: 'Entertainment'},
    {label: 'Food', value: 'Food'},
    {label: 'Animal', value: 'Animal'},
  ]);

  const selectedGenre = ref<string>('');
  const genre = selectedGenre.value;

  const visibleInputs = computed(() => {
    return textInputArray.value.filter(x => {
      if (x.label === 'Band/Artist' && selectedGenre.value !== 'Music') return false
      if (x.label === 'Video Game' && selectedGenre.value !== 'Video Game') return false
      return true
    })
  })

  const handleImageSelected = (file: File) => {
    selectedImage.value = file;
    // console.log('Image selected:', file);
  };

  const handleImageCreation = (imageURL: string) => {
    imagePreviewUrl.value = imageURL;
    // console.log(imageURL);
  };

  async function savePin(saveInputs: Record<string, string>) {

    if (!selectedImage.value) {
      console.error("No image selected!");
      return;
    }

  const imageUrl = await uploadImageToCloudinary(selectedImage.value);

  console.log(imageUrl);

  // Save data in Firestore
    await addDoc(collection(db, "pins"), {
        ...saveInputs,            // your Name, Description, etc.
        genre: selectedGenre.value,
        imageUrl: imageUrl,      // ⬅️ THIS is what you save
        createdAt: new Date()
      });


      console.log(db);

    console.log(storage);
  }

  function saveButton() {

    // Reduces the array of objects into a single object, putting input.label as the key and input.value as value
    // Starts with initial empty object, expect string keys and string values.
    const saveInputs = visibleInputs.value.reduce((acc, input) => {
      acc[input.label] = input.value
      return acc
    }, {} as Record<string, string>)

    const saveData = {
      inputs: saveInputs,
      genre: selectedGenre.value,
      rawImg: selectedImage.value,
    }

    console.log(saveData)
    console.log(saveData.inputs)

    savePin(saveInputs);
    
  }

</script>

<template>

  <!-- Button -->
  <button class="col-md-3 buttonAdd" @click="openModal">
      <i class="icon__primary bi bi-plus display-2"></i>
  </button>

  <!-- Modal -->

  <Modal :isVisible="isModalVisible">
    <template #header>
      <h2 class="text-center">Add a new pin!</h2>
    </template>

    <template #body>

      <div v-if="imagePreviewUrl" class="text-center mb-3">
        <img :src="imagePreviewUrl" alt="Image preview" class="col-md-5 rounded img-thumbnail"/>
      </div>

      <FileInput @image-selected="handleImageSelected" @image-url="handleImageCreation"/>
        <div v-for="(x, index) in visibleInputs" :key="index">

          <InputField v-model="x.value" :options="[x]"/>
          <MultipleSelector v-if="x.label === 'Description'" v-model="selectedGenre" :genres="genreArray"/>

        </div>
        
      </template>

    <template #footer>
      <button @click="saveButton">Save</button>
      <button @click="closeModal">Close</button>
    </template>
  </Modal>

</template>

<style lang="scss">

@use '../../css/app.scss';

</style>

