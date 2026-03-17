<script setup lang="ts">
  import { ref } from 'vue';

  defineProps({
    ImgSrc: {
      type: String
    },
    Class: {
      type: String,
      default: null,
    }
});

</script>

<template>

  <div :class="[`${Class}`, ` pin`]">

    <img class="pin__img" :src="ImgSrc">

  </div>


</template>

<style lang="scss">

@use '../../css/app.scss';

</style>

