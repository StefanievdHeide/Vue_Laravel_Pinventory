<script setup lang="ts">
import { ref } from 'vue';

defineProps({
    icon: {
        type: String,
        default: '',
    },
    iconSize: {
        type: String,
        default: '',
    },
    size: {
        type: String,
        default: 'primary',
    },
    imageIcon: {
        type: String,
        default: null,
    },
    margin: {
        type: String,
        default: 'mx-2',
    },
    eclass: {
        type: String,
        default: ''
    }
});

</script>

<template>
  
    <button :class="[`col-md-2 buttonAdd buttonAdd__${size}`, `${margin}`, `${eclass}`]">
        <i v-if="icon" :class="[`icon__primary icon__primary--${iconSize} `, `bi bi${icon}`, 'display-2' ]"></i>
        <img v-if="imageIcon" :src="imageIcon" alt="" class="icon__image col-md-2"/>
    </button>

</template>

<style scoped lang="scss">
@use '../../css/app.scss';

</style>