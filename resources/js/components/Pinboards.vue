<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { getFirestore, collection, onSnapshot, doc, deleteDoc } from 'firebase/firestore';
import app from "../firebaseconfig.js";
import Pin from './pin.vue';

const db = getFirestore(app);
let unsubscribe: (() => void) | null = null
const pins = ref<Array<any>>([]);
const draggedPin = ref<any>(null);
const boardPins = ref<any[]>([])

function loadingPins() {
    unsubscribe = onSnapshot(collection(db, 'pins'), (snapshot) => {
        pins.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data()}))
    })
}
    
onMounted(loadingPins);


function startDrag(pin: any) {
    draggedPin.value = pin
}

function dropPin() {
    if (!draggedPin.value) return

    boardPins.value.push(draggedPin.value);

    pins.value = pins.value.filter(
        p => p.id !== draggedPin.value.id
    )

    draggedPin.value = null
}



</script>

<template>

  <div class="pinboard">
    <div class="pinboard__title">test</div>

    <div class="dropField row justify-content-center">
        <div class="dropField pinboard__content justify-content-center border border-warning"
            @drop="dropPin"
            @dragover.prevent
        >
        
            <Pin
                v-for="pin in boardPins"
                :key="pin.id"
                :ImgSrc="pin.imageUrl"
            />
        </div>        
    </div>

  </div>

  <div class="dragDiv d-flex align-items-center">
    <Pin
        v-for="pin in pins"
        :key="pin.id"
        :ImgSrc="pin.imageUrl"
        draggable="true"
        @dragstart="startDrag(pin)"
        />
  </div>


</template>

<style lang="scss">

@use '../../css/app.scss';

</style>
