"use client";
import { mergeClassNames } from '@/utils/classNames';
import React, { useEffect, useState } from 'react';
import { FaCheck } from 'react-icons/fa6';
import { FaPenToSquare } from 'react-icons/fa6';
import Modal from '../Modal/Modal';

import { useTodosStore } from '@/stores/todos';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

const Todo = ({content, index}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { todos, removeTodo, updateTodo  } = useTodosStore();
  const editor = useEditor({
    extensions: [StarterKit],
    content: "",
    immediatelyRender: false
  });

  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);

  const toggleBold = () => {
    editor?.chain().focus().toggleBold().run();
  };

  const toggleItalic = () => {
    editor?.chain().focus().toggleItalic().run();
  };


  useEffect(() => {
    if (!editor) return;

    const update = () => {
      setIsBold(editor.isActive("bold"));
      setIsItalic(editor.isActive("italic"));
    };

    editor.on("selectionUpdate", update); // dispara quando o cursor ou seleção muda
    editor.on("transaction", update); // dispara quando há mudanças no conteúdo

    return () => {
      editor.off("selectionUpdate", update);
      editor.off("transaction", update);
    }
  }, [editor]);

  useEffect( () => {
    if(isModalOpen) {
      console.log(index);
      const todo = todos.find((todo) => todo.id === index)
      if(todo) {
        editor.commands.setContent(todo.description);
      }
    }
  } ,[isModalOpen]);

  const editarTodo = () => {
    updateTodo(
      index, 
      editor.getHTML()
    );
    setIsModalOpen(false);
  }
  const handleClick = () => {
    const selection = window.getSelection();
    if(selection && selection.toString().length > 0)
      return;
    setIsModalOpen(true);
  }
  const handleCompletedTodo = () => {
    removeTodo(index);
  }
  return (
    <>
    <div className='flex flex-row mb-2 relative'>
      <div
        onClick={handleClick}
        title="Clique para editar Todo"

        className={mergeClassNames(
          "bg-gradient-to-b  from-slate-50 to-slate-100",
          "border border-slate-300 ",
          "w-full py-2 px-2",
          "rounded-l",
          "resize-none",
        )}
        dangerouslySetInnerHTML={{ __html: content }}
      >
      </div>
      <button onClick={handleCompletedTodo} title='Completar Todo' aria-label="Completar Todo" className={mergeClassNames(
        "flex justify-center items-center px-4",
        "py-3",
        "hover:cursor-pointer",
        'ml-2 border rounded-r border-slate-300  bg-gradient-to-b  from-slate-50 to-slate-100'
      )}
      >
        <FaCheck aria-hidden={true} size={20}/>
      </button>
    </div>
    {isModalOpen && <Modal
      isOpen={isModalOpen}
      setIsOpen={setIsModalOpen}  
      title={`Editando Todo`}
    >
      <div className='flex mb-2'>
        <button 
          onClick={toggleBold}
          className={mergeClassNames(
          'font-bold flex-1 bg-slate-200 p-1 cursor-pointer rounded-l border-r border-slate-600',
          isBold && "!bg-indigo-300"
        )}>
          B
        </button>
        <button 
          onClick={toggleItalic}
          className={mergeClassNames(
          'italic font-serif flex-1 bg-slate-200 p-1 cursor-pointer  border-r border-slate-600',
          isItalic && "!bg-indigo-300"
        )}>
          I
        </button>
        <button onClick={editarTodo}  className='flex-1 text-shadow-md text-white font-medium cursor-pointer p-1 rounded-r bg-green-300'>
          Salvar
        </button>
      </div>
      <EditorContent editor={editor}/>
    </Modal>}
    </>
  )
}

export default Todo