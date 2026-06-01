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
const transformHandles: PIXI.Graphics[] = [];
const modalMode = ref<'color' | 'save'>('color');
const designName = ref('');

function openColourModal(item: Ishapes | Isprites) {
    selectedItem.value = item;
    selectedColor.value = '#000000';
    modalMode.value = 'color';
    isModalVisible.value = true;
}

function openSaveModal() {
    designName.value = '';
    modalMode.value = 'save';
    isModalVisible.value = true;
}

function closeModal() {
    isModalVisible.value = false;
    selectedItem.value = null;
}

// Function to create shapes with sharp corners such as octagon, square etc.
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

// Function for generating a heart shape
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

// Function for creating a triangle shape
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

// Object of shapes to be called later and turned into sprites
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
];

// Objact for holding the paths of the webp files to use later as sprites
const webpDB: Isprites[] = [
    { 
        id: 'shield', 
        path: '/assets/Pin_Sprites/Shield_Emblem_BO_White.webp' 
    },
    {   id: 'spade', 
        path: '/assets/Pin_Sprites/Spade_Emblem_BO_White.webp' 
    },
    {   id: 'handprint', 
        path: '/assets/Pin_Sprites/Hand_Print_Emblem_BO_White.webp' 
    },
    {   id: 'pentagoninv', 
        path: '/assets/Pin_Sprites/Inverted_Pentagon_Emblem_BO_White.webp' 
    },
    {   id: 'grin', 
        path: '/assets/Pin_Sprites/Grin_Emblem_BO_White.webp' 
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
    });

    const textures =  await PIXI.Assets.load(paths);

    for (const path of paths) {
        textureCache[path] = textures[path];
    }

    await app.init({
        background: '#2a292a',
        resizeTo: pixiContainer.value,
    });

    app.stage.eventMode = 'static';
    app.stage.hitArea = app.screen;
    app.stage.on('pointermove', onDragMove);
    app.stage.on('pointerup', onDragEnd);
    app.stage.on('pointerupoutside', onDragEnd);
    app.canvas.addEventListener('wheel', e => e.preventDefault(), { passive: false });

    pixiContainer.value.appendChild(app.canvas);
});

// Function to turn PIXI.Graphics into a sprite
function graphicToSprite(graphic: PIXI.Graphics) {
    const texture = app.renderer.generateTexture(graphic);
    const sprite = new PIXI.Sprite(texture);
    sprite.eventMode = 'static';
    sprite.cursor = 'pointer';
    sprite.anchor.set(0.5);

    return sprite;
}

// Function for resizing the shape on the PIXI canvas based on scroll wheel 
function resizableShape(container: PIXI.Container, handle: PIXI.Graphics) {
    container.eventMode = 'static';

    container.on('wheel', (e: PIXI.FederatedWheelEvent) => {
        e.preventDefault();

        const scaleFactor = e.deltaY > 0 ? 0.95 : 1.05;
        const newScale = Math.max(0.1, container.scale.x * scaleFactor);

        container.scale.set(newScale);

        handle.scale.set(1 / newScale);
    });
}

// Function to rotate the shape on the PIXI canvas based on the pointer
function rotatable(container: PIXI.Container, handle: PIXI.Graphics) {
    
    let rotating = false;
    let startAngle = 0;
    let startRotation = 0;

    handle.on('pointerdown', (e) => {
        e.stopPropagation();

        rotating = true;

        const pos = container.getGlobalPosition();

        startAngle = Math.atan2(e.global.y - pos.y, e.global.x - pos.x);
        startRotation = container.rotation;        
    });

    app.stage.on('pointermove', (e) => {
        if(!rotating) return;

        const pos = container.getGlobalPosition();

        const angle = Math.atan2(e.global.y - pos.y, e.global.x - pos.x);

        container.rotation = startRotation + (angle - startAngle);
    });

    app.stage.on('pointerup', () => {
        rotating = false;
    });

}

function makeTransformCont(sprite: PIXI.Sprite){

    const container = new PIXI.Container();
    container.addChild(sprite);

    sprite.position.set(0, 0);
    sprite.anchor.set(0.5);

    const handle = new PIXI.Graphics().circle(0, -150, 8).fill('#00A8FF');

    handle.eventMode = 'static';
    handle.cursor = 'crosshair';

    container.addChild(handle);
    transformHandles.push(handle);

    return { container, sprite, handle };
}

// Function to add the shapes into their own container onto the PIXI canvas
function addShapes() {
    if (!selectedItem.value) return;

    if('create' in selectedItem.value) {
        const graphic = selectedItem.value.create().fill(selectedColor.value);
        const shape = graphicToSprite(graphic);

        shape.position.set(0, 0);

        const { container, handle } = makeTransformCont(shape);

        container.position.set(
            app.renderer.width / 2,
            app.renderer.height / 2
        );

        shape.eventMode = 'static';
        shape.cursor = 'pointer';

        shape.on('pointerdown', function(e) {
            onDragStart.call(container, e);
            getLayer.call(container, e);
        });
        resizableShape(container, handle);
        rotatable(container, handle);

        app.stage.addChild(container);

    }   else if ('path' in selectedItem.value) {
        const path = selectedItem.value.path;
        const sprite = new PIXI.Sprite(textureCache[path]); 
        sprite.anchor.set(0.5);
        sprite.scale.set(0.2);
        // Convert hex code colour to number string to change tint
        sprite.tint = parseInt(selectedColor.value.replace('#', ''), 16);
        const { container, handle } = makeTransformCont(sprite);

        container.position.set(
            app.renderer.width / 2,
            app.renderer.height / 2
        );

        sprite.eventMode = 'static';
        sprite.cursor = 'pointer';

        sprite.on('pointerdown', function(e) {
            onDragStart.call(container, e);
            getLayer.call(container, e);
        });
        resizableShape(container, handle);
        rotatable(container, handle);

        app.stage.addChild(container);
    }

    closeModal();
}

function cleanStage() {
    app.stage.removeChildren();
}

let selectedContainer: PIXI.Container | null= null;

function getLayer(this: PIXI.Container, e: PIXI.FederatedPointerEvent) {
    selectedContainer = this;
}

function changeLayer(direction: 'up' | 'down') {
    if (!selectedContainer) return;
    const index = app.stage.getChildIndex(selectedContainer);

    if (direction === 'up' && index < app.stage.children.length - 1) {
        app.stage.setChildIndex(selectedContainer, index + 1);
    }

    if (direction === 'down' && index > 0 ) {
        app.stage.setChildIndex(selectedContainer, index - 1);
    }
}

let dragTarget: PIXI.Container | null= null;
let dragOffset = new PIXI.Point();

function onDragStart(this: PIXI.Container, e: PIXI.FederatedPointerEvent) {
    dragTarget = this;
    this.alpha = 0.7;
    
    const pos = this.getGlobalPosition();
    dragOffset.set(e.global.x - pos.x, e.global.y -pos.y);
}

function onDragMove(e: PIXI.FederatedPointerEvent) {
    if (!dragTarget) return;

    dragTarget.position.set(
        e.global.x - dragOffset.x,
        e.global.y - dragOffset.y
    );
}

function onDragEnd() {
    if (!dragTarget) return;
    dragTarget.alpha = 1;
    dragTarget = null;
}

function hideHandles(hidden: boolean) {
    transformHandles.forEach(h => h.visible = !hidden);
}

function saveDesign() {
    saveCanvasToImage(designName.value);
    closeModal();
}

async function saveCanvasToImage(name: string) {
    hideHandles(true);
    
    // Force a render so visibility changes apply
    app.renderer.render(app.stage);

    const texture = PIXI.RenderTexture.create({
        width: app.screen.width,
        height: app.screen.height,
        resolution: app.renderer.resolution,
    });

    app.renderer.render({
        container: app.stage,
        target: texture,
    });

    // Extract from the PIXI app canvas with base64 string
    const imageData = await app.renderer.extract.base64({
        target: texture,
        format: 'png',
    }); 
    const link = document.createElement('a');
    link.href = imageData; 
    link.download = name || 'pin-design'; 
    document.body.appendChild(link); 
    link.click(); 

    document.body.removeChild(link); 

    texture.destroy(true);
    hideHandles(false);
}

</script>

<template>

    <div class="row justify-content-center mt-3">
        <div class="col-md-8 d-flex justify-content-center">
            <Button :icon="'-floppy-fill'" :size="'secondary'" @click="openSaveModal()"></Button>

            <Button :icon="'-eraser'" :size="'secondary'" @click="cleanStage()"></Button>

            <Button :icon="'-back'" :size="'secondary'" @click="changeLayer('down')"></Button>
            <Button :icon="'-front'" :size="'secondary'" @click="changeLayer('up')"></Button>
        </div>
    </div>

    <div class="row justify-content-center">
        <div class="pixi-container col-md-4 my-4 d-flex justify-content-center" ref="pixiContainer"></div>
    </div>

    <div class="row justify-content-center">
        <div class="row row-cols-md-6 g-3 mb-4 justify-content-center">
            <Button
                v-for="shape in shapeDB"
                :key="shape.id"
                :icon="`-${shape.id}-fill`"
                :size="'secondary'"
                :margin="'mx-2'" 
                @click="openColourModal(shape)"
            />

            <Button
                v-for="sprite in webpDB"
                :key="sprite.id"
                :image-icon="sprite.path"
                :size="'secondary'" 
                :margin="'mx-2'" 
                @click="openColourModal(sprite)"
            />            
        </div>
    </div>

    <Modal :isVisible="isModalVisible">
        <template #header>
            <h2 class="text-center">
                {{ modalMode === 'color' ? 'Pick a colour!' :  'Name your pin!'}}
                </h2>
        </template>

        <template #body>
            <input 
                v-if="modalMode === 'color'"
                type="color" 
                v-model="selectedColor" 
                class="d-flex flex-wrap justify-content-center"
            />

            <input
                v-else
                type="text"
                v-model="designName"
                placeholder="Enter a design name"
                class="form-control"
            />

        </template>

        <template #footer>
            <button 
                v-if="modalMode === 'color'" 
                @click="addShapes()">
            Add
            </button>

            <button
                v-else
                @click="saveDesign()">
                Save
            </button>

            <button @click="closeModal">Close</button>
        </template>
  </Modal>

</template>

<style scoped lang="scss">
@use '../../css/app.scss';
</style>