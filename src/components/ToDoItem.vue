<template>
  <div :class="['todo-item', { completed: item.done }]">
    <input type="checkbox" :checked="item.done" @change="$emit('toggle')" />
    <span>{{ item.text }}</span>
    <a href="#" @click.prevent="$emit('remove')">🗑️</a>
  </div>
</template>

<script setup lang="ts">
import type { TodoItem } from '@/composables/useToDoList.ts'

defineProps<{ item: TodoItem }>()
defineEmits(['toggle', 'remove'])
</script>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  margin: 6px 0;
  border-radius: 8px;
  background: #f9f9f9;
  font-size: 15px;
  transition: background 0.2s;
}

.todo-item:hover {
  background: #f0f0f0;
}

.todo-item input[type='checkbox'] {
  width: 18px;
  height: 18px;
  margin-right: 12px;
  accent-color: #b088f9;
}

.todo-item span {
  flex-grow: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.todo-item.completed span {
  text-decoration: line-through;
  color: #999;
}

.todo-item.completed input[type='checkbox'] {
  accent-color: #b088f9;
}

.todo-item a {
  color: #aaa;
  text-decoration: none;
  font-size: 18px;
  padding-left: 10px;
  cursor: pointer;
}
</style>
