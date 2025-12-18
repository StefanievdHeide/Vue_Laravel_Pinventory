<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { Application, Assets, Container, Sprite } from 'pixi.js';

const pixiContainer = ref<HTMLElement | null>(null); // ref for mounting Pixi.js canvas

onMounted(async () => {
    if (pixiContainer.value) {
        // Create a new application instance
        const app = new Application({
            backgroundColor: 0x1099bb,
            resizeTo: pixiContainer.value, // Automatically resize to container
        });

        // Initialize the PixiJS application
        await app.init();

        // Ensure app.renderer is ready before accessing the view
        if (app.view) {
            pixiContainer.value.appendChild(app.view);
        }

        // Create and add a container to the stage
        const container = new Container();
        app.stage.addChild(container);

        // Load the bunny texture
        const texture = await Assets.load('https://pixijs.com/assets/bunny.png');

        // Create a 5x5 grid of bunnies in the container
        for (let i = 0; i < 25; i++) {
            const bunny = new Sprite(texture);
            bunny.x = (i % 5) * 40;
            bunny.y = Math.floor(i / 5) * 40;
            container.addChild(bunny);
        }

        const containerWidth = pixiContainer.value.offsetWidth;
        const containerHeight = pixiContainer.value.offsetHeight;

        app.renderer.resize(containerWidth, containerHeight);

        // Move the container to the center of the canvas
        container.x = containerWidth / 2;
        container.y = containerHeight / 2;

        // Center the bunny sprites in local container coordinates
        container.pivot.x = container.width / 2;
        container.pivot.y = container.height / 2;

        // Listen for animate update
        app.ticker.add((time) => {
            // Continuously rotate the container
            container.rotation -= 0.01 * time.deltaTime;
        });
    }
});
</script>

<template>
  <div ref="pixiContainer"></div>
</template>

<style scoped lang="scss">
@use '../../css/app.scss';
</style>