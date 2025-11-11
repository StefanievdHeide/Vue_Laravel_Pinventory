<script setup lang="ts">

import { defineProps, defineEmits } from 'vue';
    import type { Iinputarray } from '../interfaces';

    const { modelValue, options } = defineProps<{
        modelValue: string;
        options: Iinputarray[];
    }>();

    const emit = defineEmits<{
        (e: 'update:modelValue', value:string) : void
    }>();

    const updateInputfield = (event: Event) => {
        const value = (event.target as HTMLSelectElement).value;
        emit('update:modelValue', value);
    }


</script>

<template>
  
    <div v-for="(item, index) in options" :key="index" class="form-floating mb-3">
        <input type="text" 
        class="form-control" 
        :id="`${item.label}-${index}`" 
        :value="modelValue" 
        @input="updateInputfield">
        <label :for="`${item.label}-${index}`">{{ item.label }}</label>
    </div>
</template>

<style scoped lang="scss">
@use '../../css/app.scss';

</style>