<script setup lang="ts">
import { ref } from 'vue';

defineProps({
    icon: {
        type: String,
        default: '-plus',
    }
});

</script>

<template>

    <!--  -->
  
    <button class="col-md-3 buttonAdd">
        <i :class="['icon__primary ', `bi bi${icon}`, 'display-2']"></i>
    </button>

</template>

<style scoped lang="scss">
@use '../../css/app.scss';

</style>