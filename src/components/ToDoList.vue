<template>
  <div class="todo-app">
    <input v-model="state.newTodo" @keyup.enter="addTodo" placeholder="Add a new task..." />

    <div class="todo-lists" v-if="isAnyTasksDefined">
      <div class="todo-list">
        <b>Active task(s):</b>
        <Container
          group-name="tasks"
          :get-child-payload="(i) => todos[i]"
          @drop="(res) => onDrop(res)"
        >
          <Draggable v-for="item in todos" :key="item.id">
            <TodoItem :item="item" @toggle="toggleTodo(item)" @remove="removeTodo(item)" />
          </Draggable>
        </Container>
      </div>

      <div class="todo-list" v-show="isAnyTasksDefined">
        <b>Completed task(s):</b>
        <Container
          group-name="tasks"
          :get-child-payload="(i) => doneTodos[i]"
          @drop="(res) => onDrop(res)"
        >
          <Draggable v-for="item in doneTodos" :key="item.id">
            <TodoItem :item="item" @toggle="toggleTodo(item)" @remove="removeTodo(item)" />
          </Draggable>
        </Container>
      </div>
    </div>
    <small v-else>No tasks defined yet.</small>

    <button class="add-task" @click="addTodo" v-show="state.newTodo.trim() !== ''">
      Create a task
    </button>
  </div>
</template>

<script setup lang="ts">
import { useTodoList } from '@/composables/useToDoList.ts'
import TodoItem from '@/components/ToDoItem.vue'
import { Container, Draggable } from 'vue3-smooth-dnd'

const { state, todos, doneTodos, isAnyTasksDefined, addTodo, removeTodo, toggleTodo, onDrop } =
  useTodoList()
</script>

<style scoped>
.todo-app {
  min-width: 400px;
  margin: auto;
  font-family: 'Inter', sans-serif;
  color: #5a5f73;
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.06);

  @media screen and (max-width: 400px) {
    min-width: 300px;
    width: 100%;
  }
}

.todo-lists {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.todo-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

input {
  width: 100%;
  padding: 10px 12px;
  margin-bottom: 20px;
  border-radius: 8px;
  border: 1px solid #ddd;
  font-size: 14px;
}

button.add-task {
  display: block;
  margin: 20px auto 0;
  background: #b088f9;
  color: white;
  border: none;
  padding: 12px 20px;
  font-weight: bold;
  font-size: 14px;
  border-radius: 24px;
  box-shadow: 0 6px 20px rgba(176, 136, 249, 0.4);
  cursor: pointer;
  transition: background 0.3s ease;
}

button.add-task:hover {
  background: #9d71f9;
}
</style>
