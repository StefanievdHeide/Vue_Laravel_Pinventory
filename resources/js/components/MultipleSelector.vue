<script setup lang="ts">
    import type { Igenres } from '../interfaces';

    const { modelValue, genres } = defineProps<{
        modelValue: string;
        genres: Igenres[];
    }>();

    const emit = defineEmits<{
        (e: 'update:modelValue', value:string) : void
    }>();

    const updateSelector = (event: Event) => {
        const value = (event.target as HTMLSelectElement).value;
        emit('update:modelValue', value);
        // console.log(value);
    }

</script>

<template>
  
    <div class="form-floating mb-3">
        <select class="genre-select form-select" id="floatingSelect" :value="modelValue" @change="updateSelector">
            <option value="" disabled hidden>Select a genre</option>
            <option
            v-for="(name, index) in genres"
            :key="index"
            :value="name.value"
            style="font-family: 'ArcadeClassic2', sans-serif; color: #000;"
            >
                {{ name.value }}
            </option>
        </select>
        <label for="floatingSelect">Genre</label>
    </div>
</template>

<style scoped lang="scss">
@use '../../css/base.scss' as base;
@use '../../css/app.scss';


.genre-select {
    font-family: 'ArcadeClassic2', sans-serif !important;  /* Apply to the select element */
    color: base.$Black;
}

.genre-select option {
    font-family: 'ArcadeClassic2', sans-serif !important;  /* Apply custom font to the options */
    color: base.$Black;
}

</style>