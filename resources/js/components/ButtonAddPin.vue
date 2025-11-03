<script>
    import Modal from './Modal.vue';


    export default {
        name: 'ButtonAddPin',
        components: {
            Modal,
        },

        methods: {
            openModal() {
                this.$refs.modal.open(); // Opens the modal using the 'open' method of the Modal component
            },
            closeModal() {
                this.$refs.modal.close(); // Closes the modal using the 'close' method of the Modal component
            },
        },
    };
</script>

<template>

    <!-- Button -->
    <button class="col-md-3 buttonAdd" @click="openModal">
        <i class="icon__primary bi bi-plus display-2"></i>
    </button>

    <!-- Modal -->

    <Modal ref="modal">
      <template v-slot:header>
        <h1>I'm a Modal Header!</h1>
      </template>

      <template v-slot:body>
        <p>This is the body content of the modal.</p>
      </template>

      <template v-slot:footer>
        <button @click="closeModal">Close</button>
      </template>
    </Modal>




</template>

<style lang="scss">

@use '../../css/app.scss';

</style>

