import { create } from "zustand";
import { persist } from "zustand/middleware"

/**
 * @typedef {Object} Todo
 * @property {string} id - Identificador único do todo
 * @property {DOMNode} description - Texto da tarefa
 * @property {boolean} done - Estado de conclusão
 */
/**
 * @typedef {Object} TodosStore
 * @property {Todo[]} todos - Lista de Todos
 * @property {String} searchString - String de pesquisa
 * @property {(string: String) => void} setSearchString - Define a string de pesquisa/filtro
 * @property {(newTodo: Todo) => void} addTodo - Adicionar novo Todo
 * @property {(todoId: Number) => void} removeTodo - Remove um Todo pelo número do id
 * @property {(todoid: Number, newContent: any) => void} updateTodo - Atualiza um Todo pelo id definindo um novo conteúdo para ele
 */
/**
 * @type {import("zustand").UseBoundStore<import('zustand').StoreApi<TodosStore>>}
 */
export const useTodosStore = create( 
  persist(
    (set) => ({
      todos: [],
      searchString: "",
      setSearchString: (string) => set( () => ({searchString: string})),
      addTodo: (newTodo) => set((state) => ({todos: [...state.todos, newTodo] })),
      removeTodo: (todoId) => set((state) => ({todos: state.todos.filter( (todo) => todo.id != todoId )})),
      updateTodo: (todoId, newContent) => set((state) => ({
        todos: state.todos.map((todo) => todo.id == todoId ? { ...todo, description: newContent } : todo)
      }))
    }),
    { name: "todos-storage"}
  )

)