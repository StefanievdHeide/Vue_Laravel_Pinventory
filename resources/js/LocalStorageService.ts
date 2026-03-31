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

    console.log( "Data on the board" ,boardData);


}




// export const localStorageService = {
//   getPins() {
//     return JSON.parse(localStorage.getItem(PINS_KEY) || '[]')
//   },

//   savePin(pin: Record<string, any>) {
//     const pins = this.getPins()
//     pins.push(pin)
//     localStorage.setItem(PINS_KEY, JSON.stringify(pins))
//   },

//   deletePin(id: number) {
//     const pins = this.getPins().filter(p => p.createdAt !== id)
//     localStorage.setItem(PINS_KEY, JSON.stringify(pins))
//   },

//   getBoards() {
//     return JSON.parse(localStorage.getItem(BOARDS_KEY) || '[]')
//   },

//   saveBoard(board: { boardTitle: string, pinsOnBoard: any[] }) {
//     const boards = this.getBoards()
//     boards.push(board)
//     localStorage.setItem(BOARDS_KEY, JSON.stringify(boards))
//   },

//   clearAll() {
//     localStorage.removeItem(PINS_KEY)
//     localStorage.removeItem(BOARDS_KEY)
//   }
// }