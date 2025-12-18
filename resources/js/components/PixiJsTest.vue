<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { Application, Graphics } from 'pixi.js';

const pixiContainer = ref<HTMLElement | null>(null);

let app: Application;
let rect: Graphics;
let masky: Graphics;

    const shapes = [ 
        () => new Graphics().rect(0, 0, 400, 400).fill('orange'), 
        () => new Graphics().star(160, 160, 5, 100).fill('yellow'), 
        () => new Graphics().circle(0, 0, 100).fill('green'), 
        () => new Graphics().ellipse(0, 0, 150, 100).fill('red'), 
        () => new Graphics().star(160, 160, 9, 100).fill('purple'), 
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

    // rect = new Graphics().rect(0, 0, 400, 400).fill('blue');
    // masky = new Graphics().star(160, 160, 8, 100).fill('yellow');

    // masky.width = 240;
    // masky.height = 240;

    // rect.setMask({
    //     mask: masky,
    //     inverse: false,
    // });

    // Center stage
    app.stage.position.set(
        app.renderer.width / 2 - 200,
        app.renderer.height / 2 - 200
    );
});

// 3️⃣ Button click handler
function addShapes() {
    app.stage.removeChildren();

    const randomize = shapes[Math.floor(Math.random() * shapes.length)];
    const masky = randomize();

    rect = new Graphics().rect(0, 0, 400, 400).fill('blue');

    masky.width = 240;
    masky.height = 240;

    rect.setMask({
        mask: masky,
        inverse: false,
    });

    // const randomize = shapes[Math.floor(Math.random() * shapes.length)];
    // const randomShape = randomize();

    // randomShape.height = 240;
    // randomShape.width = 240;

    // randomShape.pivot.set(
    //     randomShape.width / 2,
    //     randomShape.height / 2
    // );

    // randomShape.position.set(240, 240);

    app.stage.addChild(rect, masky);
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