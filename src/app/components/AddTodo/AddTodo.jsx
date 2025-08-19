"use client";
import React, { useState, useRef, useEffect } from 'react'
import { mergeClassNames } from '@/utils/classNames';
import Modal from '@/app/components/Modal/Modal';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import "./Editor.css"
import { FaPlus } from 'react-icons/fa6';

import { useTodosStore } from '@/stores/todos';

const AddTodo = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const editor = useEditor({
    extensions: [StarterKit],
    content: "",
    immediatelyRender: false
  })
  const { addTodo, todos } = useTodosStore();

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

  useEffect(() => {
    if (isModalOpen && editor) {
      editor.commands.setContent(""); 
      setIsBold(false);
      setIsItalic(false);
    }
  }, [isModalOpen, editor]);

  const salvarTodo = () => {
    addTodo({
      id: todos.length,
      description: editor.getHTML(),
      done: false
    });
    setIsModalOpen(false);
  }
  return (
    <>
      <button
        className={mergeClassNames(
          "p-1.5 mb-4",
          "border rounded ",
          "flex justify-center",
          "border-slate-300 hover:border-blue-300 focus:outline-blue-300",
          "hover:bg-blue-50 hover:text-white"
        )}
        onClick={() => setIsModalOpen(true)}
        aria-label='Adicionar Todo'
        title='Adicionar Todo'
      >
        <FaPlus style={{stroke: "black", strokeWidth: 4}} aria-hidden="true" size={20}/>
      </button>
      {isModalOpen && <Modal
        isOpen={isModalOpen}
        setIsOpen={setIsModalOpen}
        title={"Adicionar novo Todo"}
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
          <button onClick={salvarTodo} className='flex-1 text-shadow-md text-white font-medium cursor-pointer p-1 rounded-r bg-green-300'>
            Salvar
          </button>
        </div>
        {/* <div
          //ref={editorRef}
          contentEditable
          className='p-2 border rounded rounded border-slate-300 hover:border-blue-300 focus:outline-blue-300'
        >

        </div> */}
        <EditorContent editor={editor} />
      </Modal>}
    </>
  )
}

export default AddTodo