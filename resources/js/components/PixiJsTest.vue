<script setup lang="ts">
import { onMounted, ref } from 'vue';
import * as PIXI from 'pixi.js';
import type { Ishapes } from '../interfaces';
import type { Ibgshape } from '../interfaces';
import type { Irarities } from '../interfaces';
import Button from './Button.vue';

const pixiContainer = ref<HTMLElement | null>(null);

let app: PIXI.Application;


function regularPolygon(sides: number, radius: number): PIXI.Graphics {
    const g = new PIXI.Graphics();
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

function triangle(radius: number): PIXI.Graphics {
  const g = new PIXI.Graphics();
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
                () => new PIXI.Graphics().circle(0, 0, 120),
                () => new PIXI.Graphics().star(0, 0, 5, 120),
            ],
        },
        {
            layers: [
                () => new PIXI.Graphics().circle(0, 0, 120),
                () => triangle(120)
            ],
        },
    ];

onMounted(async () => {

    if (!pixiContainer.value) return;

    //initialise pixijs app
    app = new PIXI.Application();

    await app.init({
        background: '#FFFFFF',
        resizeTo: pixiContainer.value,
    });

    app.stage.eventMode = 'static';
    app.stage.hitArea = app.screen;
    app.stage.on('pointerup', onDragEnd);
    app.stage.on('pointerupoutside', onDragEnd);

    pixiContainer.value.appendChild(app.canvas);
});

function addShapes() {
    app.stage.removeChildren();
    
        const graphic = new PIXI.Graphics().circle(0, 0, 120);
        graphic.fill('#E09F00');
        
        const texture = app.renderer.generateTexture(graphic);
        const shape = new PIXI.Sprite(texture);
        shape.eventMode = 'static';
        shape.cursor = 'pointer';
        shape.anchor.set(0.5);
        shape.on('pointerdown', onDragStart, shape);
        
        app.stage.addChild(shape);
        
        let resizing = false;
        let startY = 0;
        let startScale = 1;

        shape.on('rightdown', (e) => {
            resizing = true;
            startY = e.global.y;
            startScale = shape.scale.x;
        });

        app.stage.on('pointermove', (e) => {
            if (!resizing) return;

            const delta = (e.global.y - startY) * 0.005;
            const scale = Math.max(0.1, startScale + delta);
            shape.scale.set(scale);
        });

        app.stage.on('pointerup', () => {
            resizing = false;
        });
}

let dragTarget: any = null;

function onDragMove(event: any) {
  if (dragTarget) {
    dragTarget.parent.toLocal(event.global, null, dragTarget.position);
  }
}

function onDragStart(this: any) {
  // store a reference to the data
  // the reason for this is because of multitouch
  // we want to track the movement of this particular touch
  // this.data = event.data;
  this.alpha = 0.5;
  dragTarget = this;
  app.stage.on('pointermove', onDragMove);
}

function onDragEnd() {
  if (dragTarget) {
    app.stage.off('pointermove', onDragMove);
    dragTarget.alpha = 1;
    dragTarget = null;
  }
}




</script>

<template>
    <div ref="pixiContainer">
    </div>

    <div class="col-md-10">
        <button class="col-md-3 buttonAdd" @click="addShapes">
            <i class="icon__primary bi bi-plus display-2"></i>
        </button>
    </div>

    <Button icon="-circle-fill" @click=""></Button>

  
</template>

<style scoped lang="scss">
@use '../../css/app.scss';
</style>