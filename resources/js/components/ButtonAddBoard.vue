<script setup lang="ts">
    import { computed, ref } from 'vue';
    import Modal from './Modal.vue';
    import Pinboards from './Pinboards.vue';

  const isModalVisible = ref(false);

  function openModal() {
    isModalVisible.value = true;
  }

  function closeModal() {
    isModalVisible.value = false;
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
        
    </template>

    <template #footer>
      <button @click="">Save</button>
      <button @click="closeModal">Close</button>
    </template>
  </Modal>

</template>

<style lang="scss">

@use '../../css/app.scss';

</style>

