import { ref } from "vue";
import { Ipin, IPinBoard } from "./interfaces";

const PINS_KEY = 'pins'
const BOARDS_KEY = 'boards'

export const pins = ref<Ipin[]>(loadPins());
export const boards = ref<IPinBoard[]>(loadBoards())

export function loadPins() {

    try {
        return JSON.parse(localStorage.getItem(PINS_KEY) || '[]');
    } catch {
        return [];
    }
}

export function loadBoards() {
    try {
        return JSON.parse(localStorage.getItem(BOARDS_KEY) || '[]');
    } catch {
        return [];
    }

}

export function savePin(pin: Ipin) {

    let storedPins: Ipin[] = [];

    try {
        const stored = localStorage.getItem(PINS_KEY);
        storedPins = stored ? JSON.parse(stored) : [];
    } catch (err) {
        console.error("Failed to parse localStorage:", err);
        storedPins = [];
    }

    storedPins.push(pin);
    console.log(storedPins);

    localStorage.setItem(PINS_KEY, JSON.stringify(storedPins));

    pins.value = storedPins;

    console.log("Updated pins:", pins.value);

    console.log(localStorage.getItem(PINS_KEY))
}

export function updatePin(updatedPin: Ipin) {

    const stored = localStorage.getItem(PINS_KEY);
    const storedPins: Ipin[] = stored ? JSON.parse(stored) : [];
    
    const index = storedPins.findIndex(p => p.id === updatedPin.id);

    if (index !== -1) {
        storedPins[index] = updatedPin;
        pins.value = storedPins;
    }

    localStorage.setItem(PINS_KEY, JSON.stringify(storedPins));
}

export function deletePin(pinID: string) {
    console.log("the pin ID", pinID);

    const stored = localStorage.getItem(PINS_KEY);
    const storedPins: Ipin[] = stored ? JSON.parse(stored) : [];

    console.log(storedPins)
    
    const filteredPins = storedPins.filter(p => p.id !== pinID);

    console.log(filteredPins)

    pins.value = filteredPins


    localStorage.setItem(PINS_KEY, JSON.stringify(filteredPins));
}

export function saveBoard(boardData: IPinBoard) {

    console.log( "Data on the board" , boardData);

    let storedBoards: IPinBoard[] = [];

    try {
        const stored = localStorage.getItem(BOARDS_KEY);
        storedBoards = stored ? JSON.parse(stored) : [];
        console.log(stored);
    } catch (err) {
        console.error("Failed to parse localStorage:", err);
        storedBoards = [];
    }

    console.log("storedstuff" ,storedBoards)
    
    storedBoards.push(boardData);
    console.log("pushed data" ,storedBoards);
    console.log(localStorage.getItem(BOARDS_KEY))

    localStorage.setItem(BOARDS_KEY, JSON.stringify(storedBoards));

    boards.value = storedBoards;

    console.log(localStorage.getItem(BOARDS_KEY))

}

export function deleteBoard(boardID: string) {

    console.log("pins LSService", pins.value)

    console.log("LSservice" ,boardID)

    const stored = localStorage.getItem(BOARDS_KEY);
    const storedBoards: IPinBoard[] = stored ? JSON.parse(stored) : [];

    console.log(storedBoards)
    
    const filteredBoards = storedBoards.filter(p => p.id !== boardID);

    console.log(filteredBoards)

    boards.value = filteredBoards

    localStorage.setItem(BOARDS_KEY, JSON.stringify(filteredBoards));
}

export function clearAll() {
    localStorage.clear()
}