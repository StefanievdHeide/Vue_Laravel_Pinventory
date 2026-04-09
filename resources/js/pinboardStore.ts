import { ref } from 'vue'

export const activeBoard = ref<null | { id: string; title: string }>()

export function createBoard(title: string, id: string) {
  activeBoard.value = { id, title }
}

export function clearBoard() {
  activeBoard.value = null
}