<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { Application, Graphics } from 'pixi.js';
import type { Ishapes } from '../interfaces';

const pixiContainer = ref<HTMLElement | null>(null);

let app: Application;
let rect: Graphics;
let masky: Graphics;


function regularPolygon(sides: number, radius: number): Graphics {
    const g = new Graphics();
    const points: number[] = [];

    for (let i = 0; i < sides; i++) {
        const angle = (i / sides) * Math.PI * 2;
        points.push(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius
        );
    }

    g.poly(points);
    g.rotation = Math.PI / sides;
    return g;
}

    const shapes: Ishapes[] = [ 
        // { 
        //     baseSize: 120, 
        //     create: () => new Graphics().rect(-60, -60, 120, 120), 
        // }, 
        { 
            baseSize: 120, 
            create: () => new Graphics().star(0, 0, 5, 60), 
        }, 
        { 
            baseSize: 120, 
            create: () => new Graphics().circle(0, 0, 60), 
        }, 
        
        { 
            baseSize: 120, 
            create: () => new Graphics().star(0, 0, 9, 60), 
        },
        {
            baseSize: 120,
            create: () => {
                const g = new Graphics();

                g.poly([
                0, -60,    // top
                52, 30,    // bottom right
                -52, 30,   // bottom left
                ]);

                return g;
            },
        },
        {
            baseSize: 120,
            create: () => regularPolygon(8, 60),
        },
        {
            baseSize: 120,
            create: () => regularPolygon(4, 60),
        },
        // { 
        //     baseSize: 110, 
        //     create: () => new Graphics().ellipse(0, 0, 80, 60), 
        // }, 
    ];

    const palettes = [
        ['#264653', '#2A9D8F', '#E9C46A', '#F4A261', '#E76F51'],
        ['#03045E', '#0077B6', '#00B4D8', '#90DBF4'],
        ['#22223B', '#4A4E69', '#9A8C98', '#C9ADA7', '#F2E9E4'],
    ];
// T acts as placeholder for typescript type.
    function randomFrom<T>(arr: T[]): T {
        return arr[Math.floor(Math.random() * arr.length)];
    }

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

    const palette = randomFrom(palettes);
    const layersAmount = Math.floor(Math.random() * 2) + 3;

    console.log(layersAmount);

    for (let i = 0; i < layersAmount; i++) {
        const shapeSelection = randomFrom(shapes);
        console.log("end");

        console.log(shapeSelection);
        const shape = shapeSelection.create();

        const colour = randomFrom(palette);
        shape.fill(colour);

        shape.scale.set(0.6);

        // Center on stage
        shape.position.set(
            app.renderer.width / 2,
            app.renderer.height / 2
        );

        app.stage.addChild(shape);

    }
    
}
</script>

<template>
    <div ref="pixiContainer">
    </div>

    <div class="col-md-6">
        <button class="col-md-3 buttonAdd" @click="addShapes">
            <i class="icon__primary bi bi-plus display-2"></i>
        </button>
    </div>

  
</template>

<style scoped lang="scss">
@use '../../css/app.scss';
</style>