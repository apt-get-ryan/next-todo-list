"use client";
import { mergeClassNames } from '@/utils/classNames'
import React, { useEffect} from 'react';
import { useTodosStore } from '@/stores/todos';

const Header = () => {
  const { searchString, setSearchString } = useTodosStore();
  
  return (
    <header className='mb-4'>
      <input 
        value={searchString}
        onChange={ (e) => setSearchString(e.target.value)}
        className={mergeClassNames(
          "border rounded border-slate-300 hover:border-blue-300 focus:outline-blue-300",
          "w-full pl-2 py-2",
          ""
      )}
      placeholder='Pesquisar...'
      />
    </header>
  )
}

export default Header