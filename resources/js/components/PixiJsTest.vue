<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { Application, Graphics } from 'pixi.js';

const pixiContainer = ref<HTMLElement | null>(null);

let app: Application;
let rect: Graphics;
let masky: Graphics;

    const shapes = [ 
        () => new Graphics().rect(-50, -50, 100, 100).fill('orange'), 
        () => new Graphics().star(0, 0, 5, 100).fill('yellow'), 
        () => new Graphics().circle(0, 0, 100).fill('green'), 
        () => new Graphics().ellipse(0, 0, 150, 100).fill('red'), 
        () => new Graphics().star(0, 0, 9, 100).fill('purple'), 
    ];

onMounted(async () => {

    if (!pixiContainer.value) return;

    //initialise pixijs app
    app = new Application();
    await app.init({
        background: '#FFFFFF',
        resizeTo: pixiContainer.value,
    });

    pixiContainer.value.appendChild(app.canvas);
});

// 3️⃣ Button click handler
function addShapes() {
    app.stage.removeChildren();

    const randomize = shapes[Math.floor(Math.random() * shapes.length)];
    const randomShape = randomize();

    randomShape.scale.set(0.6);

    // Center on stage
    randomShape.position.set(
        app.renderer.width / 2,
        app.renderer.height / 2
    );

    app.stage.addChild(randomShape);
}
</script>

<template>
  <div ref="pixiContainer"></div>

  <button class="col-md-3 buttonAdd" @click="addShapes">
    <i class="icon__primary bi bi-plus display-2"></i>
  </button>
</template>

<style scoped lang="scss">
@use '../../css/app.scss';
</style>