import { X } from 'lucide-react'
import type { ReactNode } from 'react'

type ModalProps = {
  children: ReactNode
  onClose: () => void
}

function Modal({ children, onClose }: ModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/50
                 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Transaction form"
        className="relative w-full max-w-lg
                   max-h-[90vh] overflow-y-auto
                   bg-[#D6D6D6] rounded-2xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4
                     cursor-pointer hover:opacity-60"
        >
          <X size={24} />
        </button>

        {children}
      </div>
    </div>
  )
}

export default Modal