import React from 'react';
import { Dialog } from 'radix-ui';
import { FaXmark } from 'react-icons/fa6';
import { mergeClassNames } from '@/utils/classNames';

const Modal = ({isOpen, setIsOpen, title, description, children}) => {
  return (
    <Dialog.Root open={isOpen}  onOpenChange={setIsOpen}>
        <Dialog.Portal>
          <Dialog.Overlay 
            className={mergeClassNames(
            "fixed inset-0 data-[state=open]:animate-overlayShow",
            "bg-gray-900/50",
          )}
          onClick={(event) => {
            setIsOpen(false);
          }}
          />
          <Dialog.Content 
            onInteractOutside={async (event) => {
              event.preventDefault();
            }}
            className={mergeClassNames(
            'fixed top-1/2 left-1/2',
            "bg-slate-50 rounded-md",
            "-translate-x-1/2 -translate-y-1/2",
            "max-h-[85vh] w-[90vw] max-w-[500px]",
            "shadow shadow-blue-950/35",
            "p-4",
            "focus:outline-0"
          )}>
            <Dialog.Title className={mergeClassNames(
              "font-semibold text-lg m-0"
            )}>
              {title}
            </Dialog.Title>
            <Dialog.Description>
              {description}
            </Dialog.Description>
              {children}
            <Dialog.Close asChild>
              <button
                className="absolute right-2.5 top-2.5 inline-flex size-[25px] appearance-none items-center justify-center rounded-full text-violet11 bg-slate-400/20 hover:bg-slate-500/20 focus:shadow-[0_0_0_2px] focus:shadow-slate-600/20 focus:outline-none"
                aria-label="Close"
              >
						    <FaXmark />
              </button>
            </Dialog.Close>
          </Dialog.Content>

        </Dialog.Portal>
      </Dialog.Root>
  )
}

export default Modal