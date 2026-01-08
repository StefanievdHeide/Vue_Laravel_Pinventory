<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { Application, Graphics } from 'pixi.js';
import type { Ishapes } from '../interfaces';
import type { Ibgshape } from '../interfaces';
import type { Irarities } from '../interfaces';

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

function triangle(radius: number): Graphics {
  const g = new Graphics();
  const points: number[] = [];

  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2 - Math.PI / 2;
    points.push(
      Math.cos(angle) * radius,
      Math.sin(angle) * radius
    );
  }

  g.poly(points);
  return g;
}

    const backroundShapes: Ibgshape[] = [
        {
            layers: [
                () => regularPolygon(4, 180),
                () => regularPolygon(8, 120),
            ],
        },
        {
            layers: [
                () => new Graphics().circle(0, 0, 120),
                () => new Graphics().star(0, 0, 5, 120),
            ],
        },
        {
            layers: [
                () => new Graphics().circle(0, 0, 120),
                () => triangle(120)
            ],
        },
    ];

    const palettes: Irarities[] = [
        {
            tier: "common",
            colours: ['#6B8E23', '#3E6B3E'],
            chance: 61
        },
        {
            tier: "uncommon",
            colours: ['#0077B6', '#48CAE4'],
            chance: 25
        },
        {
            tier: "rare",
            colours: ['#5A189A', '#7B2CBF'],
            chance: 8
            
        },
        {
            tier: "epic",
            colours: ['#E09F00', '#FFB703'],
            chance: 4
        },
        {
            tier: "legendary",
            colours: ['#D84315', '#FF6F00'],
            chance: 1
        }
        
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

function pickRarity() {
    var filler = 100 - palettes.map(r => r.chance).reduce((sum, current) => sum + current);

    if (filler <= 0) {
        console.log("chances sum is higher than 100!");
        return;
    }

    var probability = palettes.map((r, i) => Array(r.chance === 0 ? filler : r.chance).fill(i)).reduce((c, v) => c.concat(v), []);

    var pIndex = Math.floor(Math.random() * 100);
    var rarity = palettes[probability[pIndex]];

    return rarity;

}


// 3️⃣ Button click handler
function addShapes() {
    app.stage.removeChildren();
    
    const rarity = pickRarity();
    
    const backgroundSelection = randomFrom(backroundShapes);

    backgroundSelection.layers.forEach((createLayer, index) => {
        
        const shape = createLayer()
        console.log(shape);

        const colour = rarity?.colours[index];
        
        shape.fill(colour);

        shape.scale.set(0.6);

        // Center on stage
        shape.position.set(
            app.renderer.width / 2,
            app.renderer.height / 2
        );

        app.stage.addChild(shape);

    });
    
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