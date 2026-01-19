import { Graphics } from "pixi.js";

export interface Igenres {
    label: string;
    value: string;
}

export interface Iinputarray {
    label: string;
    value: string;
}

export interface ILocalStorageStructure {
    savedPinArray: [];
}

export interface Ishapes {
    id: string;
    create: () => Graphics;
};

export interface Isprites {
    id: string;
    path: string;
}



export interface Ibgshape {
    layers: Array<() => Graphics>;
}

export interface Irarities {
    tier: string,
    colours: string[],
    chance: number
}

// export interface IuserInput {
//     name: string;
//     description: string;
//     bandOrArtist: string;
//     videoGame: string;
// }