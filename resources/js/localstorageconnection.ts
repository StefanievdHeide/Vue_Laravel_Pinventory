// import { ref } from 'vue'
// import { ILocalStorageStructure } from './interfaces';

// export function loadLocalStorage() {
//     // Create the structure to house both favourited jokes and user made jokes in their respective array
//     const structure = ref<ILocalStorageStructure>({
//         savedPinArray: [],
//     });

//     const existing = localStorage.getItem('localData');

//     const storedData: ILocalStorageStructure = existing ? JSON.parse(existing) : { savedPinArray: []};

//     structure.value = storedData;

//     localStorage.setItem('localData', JSON.stringify(structure.value));

//     return structure.value;
// }

// export function saveLocalStorage(data: ILocalStorageStructure) {
//     localStorage.setItem('localData', JSON.stringify(data));
// }