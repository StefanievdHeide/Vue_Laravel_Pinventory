<script setup lang="ts">
    import { ref } from 'vue';
    import Modal from './Modal.vue';
    import { clearAll } from '../localstorageservice';

  const isModalVisible = ref(false);

  function openModal() {
    isModalVisible.value = true;
  }

  function closeModal() {
    isModalVisible.value = false;
  }

  function emptyStorage() {
    clearAll()
    closeModal()
  }
</script>

<template>

  <!-- Button -->
  <div class="d-flex justify-content-between">
    <button class="col-md-3 buttonAdd" @click="openModal">
      <i class="icon__primary bi bi-database-x display-2"></i>
  </button>

  </div>
  

  <!-- Modal -->

  <Modal :isVisible="isModalVisible">
    <template #header>
      <h2 class="text-center">Clear LocalStorage</h2>
    </template>

    <template #body>
      <div class="text-center mb-3">
            <p>Are you sure you want to clear the LocalStorage?</p>
        </div>
    </template>

    <template #footer>
      <button 
            @click="emptyStorage">
            Clear
        </button>

        <button @click="closeModal">Cancel</button>
    </template>
  </Modal>

</template>

<style lang="scss">

@use '../../css/app.scss';

</style>

