<script setup lang="ts">
  import { defineEmits, defineProps } from 'vue';

  const props = defineProps<{
    isVisible: boolean;
  }>();

  const emit = defineEmits<{
    (event: 'close'): void;
  }>();

  function close() {
    emit('close');
  }

</script>

<template>
  
    <div v-if="props.isVisible" class="modal__mask">
        <div class="modal__wrapper">
            <div class="modal__container">
                <div class="modal__header">
                  <slot name="header"></slot>
                </div>
                <div class="modal__body">
                  <slot name="body"></slot>
                </div>
                <div class="modal__footer d-flex justify-content-between">
                  <slot name="footer"></slot>
                </div>
            </div>
        </div>
    </div>

</template>

<style scoped lang="scss">
@use '../../css/app.scss';

</style>