<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { getFirestore, collection, onSnapshot, doc, deleteDoc } from 'firebase/firestore';
import app from "../firebaseconfig.js";
import Pin from './pin.vue';
import Button from './Button.vue';
import Pinboard from './Pinboard.vue';



</script>

<template>

    <div class="col-md-10 d-flex justify-content-center">


    </div>
    
    
    <div class="col-md-2 d-flex justify-content-center align-items-center">
        <Button :icon="'-floppy-fill'" :size="'secondary'" @click=""></Button>
    </div>


</template>

<style lang="scss">

@use '../../css/app.scss';

body {
    padding-bottom: 200px;
}

</style>
