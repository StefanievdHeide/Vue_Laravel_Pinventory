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

    localStorage.setItem(PINS_KEY, JSON.stringify(storedPins));

    pins.value = storedPins;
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
    
    const filteredPins = storedPins.filter(p => p.id !== pinID);

    pins.value = filteredPins

    localStorage.setItem(PINS_KEY, JSON.stringify(filteredPins));
}

export function saveBoard(boardData: IPinBoard) {

    console.log( "Data on the board" , boardData);

    let storedBoards: IPinBoard[] = [];

    try {
        const stored = localStorage.getItem(BOARDS_KEY);
        let storedBoards = stored ? JSON.parse(stored) : [];
    } catch (err) {
        console.error("Failed to parse localStorage:", err);
        storedBoards = [];
    }

    const index =storedBoards.findIndex(b => b.id === boardData.id);
    if (index !== -1) {
        storedBoards[index] = boardData;
    } else {
        storedBoards.push(boardData);
    }    

    localStorage.setItem(BOARDS_KEY, JSON.stringify(storedBoards));

    boards.value = storedBoards;
}

export function deleteBoard(boardID: string) {
    const stored = localStorage.getItem(BOARDS_KEY);
    const storedBoards: IPinBoard[] = stored ? JSON.parse(stored) : [];
    
    const filteredBoards = storedBoards.filter(p => p.id !== boardID);

    boards.value = filteredBoards

    localStorage.setItem(BOARDS_KEY, JSON.stringify(filteredBoards));
}

export function clearAll() {
    localStorage.clear()
    pins.value = [];
    boards.value = [];
}