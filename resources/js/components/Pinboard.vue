<script setup lang="ts">
  import { computed, ref } from 'vue';
import Pin from './pin.vue';

</script>

<template>

  <div class="pinboard">
    <div class="pinboard__title">test</div>

    <div class="pinboard__content border border-warning">
        <Pin
            Title="Placeholder"
            ImgSrc="/assets/trench.jpg"        
        />
        <Pin
            Title="Placeholder"
            ImgSrc="/assets/trench.jpg"        
        />
        <Pin
            Title="Placeholder"
            ImgSrc="/assets/trench.jpg"        
        />
        <Pin
            Title="Placeholder"
            ImgSrc="/assets/trench.jpg"        
        />
        <Pin
            Title="Placeholder"
            ImgSrc="/assets/trench.jpg"        
        />
        <Pin
            Title="Placeholder"
            ImgSrc="/assets/trench.jpg"        
        />
        
    </div>

  </div>


</template>

<style lang="scss">

@use '../../css/app.scss';

</style>

