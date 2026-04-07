<script setup lang="ts">
  import { ref } from 'vue';
  import Modal from './Modal.vue';
  import CreatePinboard from './CreatePinboard.vue';
  import { IPinBoard } from '../interfaces';
  import ButtonClearStorage from '../components/ButtonClearStorage.vue';

  const isModalVisible = ref(false);
  const boardName = ref('')
  const createdTitle = ref('')
  const showBoard = ref(false)

  function openModal() {
    isModalVisible.value = true;
  }

  function closeModal() {
    isModalVisible.value = false;
  }

  function generateId() {
    let generation = Date.now().toString(36) + Math.random().toString(36).substring(2, 11);
    let ch = "b"
    let string = ch + generation
    return string
  }  

  function sendTitle() {
    if (!boardName.value.trim()) return
    createdTitle.value = boardName.value
    boardName.value = ''
    showBoard.value = true
    closeModal()
  }

  function onSavedBoard(data: IPinBoard) {
    console.log('Board saved!', data)
    showBoard.value = false  // hide component
  }

  function closeBoard() {
    showBoard.value = false // hide component
  }

  const emit = defineEmits<{
    (e: "createBoard", title: string, id: string): void
  }>()

</script>

<template>

  <!-- Button -->
  <div class="">
    <button class="col-md-3 buttonAdd" @click="openModal">
      <i class="icon__primary bi bi-plus display-2"></i>
    </button>
  </div>
    
  <!-- Modal -->

  <Modal :isVisible="isModalVisible">
    <template #header>
      <h2 class="text-center">Add a new pin!</h2>
    </template>

    <template #body>
      <input
        type="text"
        v-model="boardName"
        placeholder="Enter a title"
        class="form-control"
      />
    </template>

    <template #footer>
      <button @click="sendTitle">Create</button>
      <button @click="closeModal">Close</button>
    </template>
  </Modal>

  <div class="row">
    <div class="d-flex align-items-start">
      <CreatePinboard v-if="showBoard" :id="generateId()" :title="createdTitle" @savedBoard="onSavedBoard" @closeCreate="closeBoard"/>
    </div>
  </div>

  

  

</template>

<style lang="scss">

@use '../../css/app.scss';

</style>

