<script setup lang="ts">
  import { computed, ref } from 'vue';
  import Modal from './Modal.vue';
  import InputField from './InputField.vue';
  import type { Igenres } from '../interfaces';
  import type { Iinputarray } from '../interfaces';
  import MultipleSelector from './MultipleSelector.vue';
  import FileInput from './FileInput.vue';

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
  
  const input = <Record<string, string>>({
    Name: '',
    Description: '',
  });

  const array = computed(() => [
    input,
    { Genre: selectedGenre.value } ,
    selectedImage.value
  ]);

   const filteredTextInputArray = computed(() => {
    return textInputArray.value.filter(item => {
      if (selectedGenre.value === 'Music' && item.label === 'Band/Artist') return true;
      if (selectedGenre.value === 'Video Game' && item.label === 'Video Game') return true;
      if (item.label !== 'Band/Artist' && item.label !== 'Video Game') return true;
      return false;
    });
  });

  const handleImageSelected = (file: File) => {
    selectedImage.value = file;
    console.log('Image selected:', file);
  };

  const handleImageCreation = (imageURL: string) => {
    imagePreviewUrl.value = imageURL;
    console.log(imageURL);
  };

  function saveButton() {
    console.log(array.value);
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
        <div v-for="(x, index) in filteredTextInputArray" :key="index">

          <InputField v-model="input[x.label]" :options="[x]"/>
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

