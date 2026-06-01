<script setup lang="ts">
  import { computed, ref } from 'vue';
  import Modal from './Modal.vue';
  import InputField from './InputField.vue';
  import type { Igenres } from '../interfaces';
  import type { Iinputarray } from '../interfaces';
  import MultipleSelector from './MultipleSelector.vue';
  import FileInput from './FileInput.vue';
  import { uploadImageToCloudinary } from '../uploadimage';
  import Button from './Button.vue';
  import { savePin } from '../localstorageservice';

  const isModalVisible = ref(false);
  const imagePreviewUrl = ref<string | null>(null);
  // Image file to save
  const selectedImage = ref<File | null>(null);
  const isSaving = ref(false)

  function openModal() {
    isModalVisible.value = true;
  }

  function closeModal() {
    isModalVisible.value = false;
    clearData();
  }

  const textInputArray = ref<Iinputarray[]>([
    {label: 'Title', value: ''},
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
  });

  const handleImageSelected = (file: File) => {
    selectedImage.value = file;
  };

  const handleImageCreation = (imageURL: string) => {
    imagePreviewUrl.value = imageURL;
  };

  function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 11);
  } 

  const isFormValid = computed(() => {
    return selectedImage.value && selectedGenre.value && visibleInputs.value.every(i => i.value.trim())
  })

  async function saveData(saveInputs: Record<string, string>) {

    if (!selectedImage.value) {
      console.error("No image selected!");
      return;
    }

    const imageUrl = await uploadImageToCloudinary(selectedImage.value);

    const savedata = {
      id: generateId(),
      ...saveInputs,            // Title and Description
      genre: selectedGenre.value,
      imageUrl: imageUrl,     
      createdAt: new Date()
    }

    savePin(savedata);
    clearData();
  }

  function clearData() {
    selectedGenre.value = '';
    imagePreviewUrl.value = null;
    selectedImage.value = null;
    
    textInputArray.value.forEach(input => {
      input.value = '';
    });
  }

  async function saveButton() {
    // Reduces the array of objects into a single object, putting input.label as the key and input.value as value
    // Starts with initial empty object, expect string keys and string values.
    const saveInputs = visibleInputs.value.reduce((acc, input) => {
      acc[input.label] = input.value
      return acc
    }, {} as Record<string, string>)

    if (isSaving.value) return
    isSaving.value = true

    try {
      await saveData(saveInputs)
      closeModal();
    } catch (err) {
      console.error('Save failed:', err);
    } finally {
      isSaving.value = false
    }

  }

</script>

<template>

  <!-- Button -->
  <Button
    :icon="isSaving ? '-hourglass-split display-2' :  '-plus display-2'"
    @click="openModal"
    :disabled="isSaving"
  />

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

          <InputField v-model="x.value" :options="[x]" />
          
          <MultipleSelector v-if="x.label === 'Description'" v-model="selectedGenre" :genres="genreArray"/> 

        </div>
        
      </template>

    <template #footer>
      <button @click="saveButton" :disabled="isSaving || !isFormValid">{{ isSaving ? 'Saving...' : 'Save' }}</button>
      <button @click="closeModal">Close</button>
    </template>
  </Modal>

</template>

<style lang="scss">

@use '../../css/app.scss';

</style>

