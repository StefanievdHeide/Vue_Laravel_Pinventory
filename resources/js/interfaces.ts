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

export interface Ipin {
    id: string
    imageUrl: string
    Title?: string
    Description?: string
    genre?: string
    "Band/Artist"?: string
    "Video Game"?: string
}

export interface IBoardData {
    boardTitle: string
    pinsOnBoard: Ipin[]
}

export interface IPinBoard {
    id: string
    boardTitle: string
    pinsOnBoard: Ipin[]
}