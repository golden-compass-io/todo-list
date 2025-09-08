import { reactive, computed } from 'vue'
import { v4 as uuid } from 'uuid'

export interface TodoItem {
  id: string
  text: string
  done: boolean
}

interface IState {
  newTodo: string
  tasks: TodoItem[]
}

export function useTodoList() {
  const state = reactive<IState>({
    newTodo: '',
    tasks: [] as TodoItem[],
  })

  const todos = computed<TodoItem[]>(() => state.tasks.filter((t) => !t.done))
  const doneTodos = computed<TodoItem[]>(() => state.tasks.filter((t) => t.done))

  function addTodo(): void {
    const text = state.newTodo.trim()
    if (text) {
      state.tasks.push({ id: uuid(), text, done: false })
      state.newTodo = ''
    }
  }

  function removeTodo(item: TodoItem): void {
    state.tasks = state.tasks.filter((t) => t.id !== item.id)
  }

  function toggleTodo(item: TodoItem): void {
    item.done = !item.done
  }

  function onDrop(result): void {
    const dragged = result.payload as TodoItem
    if (!dragged) return
    state.tasks = state.tasks.map((task) =>
      task.id === dragged.id
        ? {
            ...task,
            done: !dragged.done,
          }
        : task,
    )
  }

  return {
    state,
    todos,
    doneTodos,
    isAnyTasksDefined: computed(() => state.tasks.length > 0),
    addTodo,
    removeTodo,
    toggleTodo,
    onDrop,
  }
}
