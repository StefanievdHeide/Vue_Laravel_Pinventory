<script setup lang="ts">
import Pin from './pin.vue'
import type { Ipin } from '../interfaces';

const props = defineProps<{
  pins: Ipin[]
  draggable?: boolean
}>()

const emit = defineEmits([
  "pinDragStart",
  "pinClick",
  "drop"
])
</script>

<template>
<div class="pinboard">

  <div class="pinboard__title">
    <slot name="title"></slot>
  </div>

  <div
    class="dropField pinboard__content border border-warning"
    @drop="emit('drop')"
    @dragover.prevent
  >

    <Pin
      v-for="pin in pins"
      :key="pin.id"
      :ImgSrc="pin.imageUrl"
      :draggable="draggable"
      @dragstart="emit('pinDragStart', pin)"
      @click="emit('pinClick', pin)"
    />

  </div>

</div>
</template>

<style scoped lang="scss">
@use '../../css/app.scss';

</style>