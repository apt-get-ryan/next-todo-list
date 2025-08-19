"use client";
import React from 'react'
import Todo from '../Todo/Todo';
import { useTodosStore } from '@/stores/todos';

const DisplayTodos = () => {

  const { todos, searchString } = useTodosStore();
  const filteredTodos = todos.filter( (todo) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(todo.description, "text/html");
    const textContent = doc.body.textContent || "";

    return textContent.toLowerCase().includes(searchString.toLowerCase().trim());
  })
  return (
    <div className='mt-4'>
      {filteredTodos.map((todo) => {
        let treatedDescription = todo.description.toString().trim() == "<p></p>" ? "<p style='font-size:0.75rem'>Por favor clique para editar e descrever o Todo </p>": todo.description;
        return <Todo key={todo.id} content={treatedDescription} index={todo.id} />
      })}
    </div>
  )
}

export default DisplayTodos