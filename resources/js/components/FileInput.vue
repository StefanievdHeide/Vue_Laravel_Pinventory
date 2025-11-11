<script setup lang="ts">
import { ref } from 'vue';

// Reactive variables, one to keep track of file info like name, size etc.
// Other reactive variable to make temp imageUrl for preview
const selectedFile = ref<File | null>(null);
const imageURL = ref<string | null>(null);

const emit = defineEmits<{
  (e: 'image-selected', file: File): void;
  (e: 'image-url', imageURL: string): void;
}>();

const onFileChange = (event: Event) => {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];

  if (file) {
    emit('image-selected', file);
    const imageURL = URL.createObjectURL(file)
    emit('image-url', imageURL)
  }

  console.log(input);
  console.log(file);
};

</script>

<template>
  
    <div class="mb-3">
        <!-- <label for="formFile" class="form-label">Add an image</label> -->
        <input 
        class="form-control" 
        type="file" 
        id="formFile"
        @change="onFileChange"
        >
    </div>

    <!-- <div v-if="imageURL" class="mt-3">
      <img :src="imageURL" alt="Image preview" class="img-fluid" />
    </div> -->

</template>

<style scoped lang="scss">
@use '../../css/app.scss';

</style>