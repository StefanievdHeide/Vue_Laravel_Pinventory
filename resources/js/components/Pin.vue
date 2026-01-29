<script setup lang="ts">
  import { ref } from 'vue';

  defineProps({
    Title: {
        type: String,
        default: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    },
    ImgSrc: {
        type: String
    },
});

</script>

<template>

  <div class="pin border border-primary">

    <img class="pin__img" :src="ImgSrc">

    <div class="pin__title">{{ Title }}</div>

  </div>


</template>

<style lang="scss">

@use '../../css/app.scss';

</style>

