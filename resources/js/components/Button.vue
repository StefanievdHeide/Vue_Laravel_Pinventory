<script setup lang="ts">
import { ref } from 'vue';

defineProps({
    icon: {
        type: String,
        default: null,
    },
    size: {
        type: String,
        default: 'primary',
    },
    imageIcon: {
        type: String,
        default: null,
    }
});

</script>

<template>
  
    <button :class="['col-md-2', 'buttonAdd', `buttonAdd__${size}`]">
        <i v-if="icon" :class="['icon__primary ', `bi bi${icon}`, 'display-2' ]"></i>
        <img v-if="imageIcon" :src="imageIcon" alt="" class="col-md-2 border border-warning"/>
    </button>

</template>

<style scoped lang="scss">
@use '../../css/app.scss';

</style>