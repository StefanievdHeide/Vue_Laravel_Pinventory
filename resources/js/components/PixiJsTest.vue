<script setup lang="ts">
import { onMounted, ref } from 'vue';
import * as PIXI from 'pixi.js';
import type { Ishapes, Isprites } from '../interfaces';
import Button from './Button.vue';

const pixiContainer = ref<HTMLElement | null>(null);

let app: PIXI.Application;
const isModalVisible = ref(false);
const selectedItem = ref<Ishapes | Isprites | null>(null);
const selectedColor = ref();

function openModal(item: Ishapes | Isprites) {
    selectedItem.value = item;
    isModalVisible.value = true;
}

function closeModal() {
    isModalVisible.value = false;
}


function regularPolygon(sides: number, radius: number): PIXI.Graphics {
    const g = new PIXI.Graphics();
    const points: number[] = [];

    const rotationOffset = Math.PI / sides;

    for (let i = 0; i < sides; i++) {
        const angle = (i / sides) * Math.PI * 2 + rotationOffset;
        points.push(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius
        );
    }

    g.poly(points);
    return g;
}

function heart(radius: number, detail = 60): PIXI.Graphics {
  const g = new PIXI.Graphics();
  const points: number[] = [];

  for (let i = 0; i <= detail; i++) {
    const t = (i / detail) * Math.PI * 2;

    const x =
      16 * Math.pow(Math.sin(t), 3) * radius * 0.05;
    const y =
      -(13 * Math.cos(t)
      - 5 * Math.cos(2 * t)
      - 2 * Math.cos(3 * t)
      - Math.cos(4 * t)) * radius * 0.05;

    points.push(x, y);
  }

  g.poly(points);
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

const shapeDB: Ishapes[] = [

    {
        id: 'circle',
        create: () =>  new PIXI.Graphics().circle(0, 0, 120),
    },
    {
        id: 'star',
        create: () => new PIXI.Graphics().star(0, 0, 5, 120),
    },
    {
        id: 'triangle',
        create: () => triangle(120),
    },
    {
        id: 'octagon',
        create: () =>  regularPolygon(8, 120),
    },
    {
        id: 'square',
        create: () => regularPolygon(4, 120),
    },
    {
        id: 'heart',
        create: () => heart(120),
    }
]

const webpDB: Isprites[] = [
    { 
        id: 'shield', 
        path: '/assets/Pin_Sprites/Shield_Emblem_BO_White.webp' 
    },
    {   id: 'spade', 
        path: '/assets/Pin_Sprites/Spade_Emblem_BO_White.webp' 
    },
];

const paths: string[] = [];
const textureCache: Record<string, PIXI.Texture> = {};

onMounted(async () => {

    if (!pixiContainer.value) return;

    //initialise pixijs app
    app = new PIXI.Application();

    webpDB.forEach((item, index) => {
        paths.push(item.path)
    })

    const textures =  await PIXI.Assets.load(paths);

    for (const path of paths) {
        textureCache[path] = textures[path];
    }
    console.log(textures);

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

function graphicToSprite(graphic: PIXI.Graphics) {
    const texture = app.renderer.generateTexture(graphic);
    const sprite = new PIXI.Sprite(texture);
    sprite.eventMode = 'static';
    sprite.cursor = 'pointer';
    sprite.anchor.set(0.5);

    return sprite;
}

function resizableShape(shape: PIXI.Sprite) {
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

function addShapes() {
    if (!selectedItem.value) return;

    if('create' in selectedItem.value) {
        const graphic = selectedItem.value.create().fill(selectedColor.value);
        const shape = graphicToSprite(graphic);

        shape.on('pointerdown', onDragStart, shape);
        resizableShape(shape);

        shape.position.set(
            app.renderer.width / 2,
            app.renderer.height / 2
        );

        app.stage.addChild(shape);

    }   else if ('path' in selectedItem.value) {
        const path = selectedItem.value.path;
        const sprite = new PIXI.Sprite(textureCache[path]); 
        sprite.anchor.set(0.5);
        sprite.scale.set(0.2);
        // Convert hex code colour to number string to change tint
        sprite.tint = parseInt(selectedColor.value.replace('#', ''), 16);
        sprite.eventMode = 'static';
        sprite.cursor = 'pointer';
        sprite.on('pointerdown', onDragStart, sprite);
        resizableShape(sprite);

        sprite.position.set(
            app.renderer.width / 2,
            app.renderer.height / 2
        );
        app.stage.addChild(sprite);

    }

    closeModal();
}

let dragTarget: any = null;

function onDragMove(event: any) {
  if (dragTarget) {
    dragTarget.parent.toLocal(event.global, null, dragTarget.position);
  }
}

function onDragStart(this: any) {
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

        <Button
            v-for="shape in shapeDB"
            :key="shape.id"
            :icon="`-${shape.id}-fill`"
            @click="openModal(shape)"
        />

        <Button
            v-for="sprite in webpDB"
            :key="sprite.id"
            :image-icon="sprite.path"
            @click="openModal(sprite)"
        />
        
    </div>

    <Modal :isVisible="isModalVisible">
        <template #header>
            <h2 class="text-center">Pick a colour!</h2>
        </template>

        <template #body>
            <input type="color" v-model="selectedColor" class="d-flex flex-wrap justify-content-center">
        </template>

        <template #footer>
            <button @click="addShapes()">Add</button>
            <button @click="closeModal">Close</button>
        </template>
  </Modal>

</template>

<style scoped lang="scss">
@use '../../css/app.scss';
</style>