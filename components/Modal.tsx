"use client";

import { IoMdCloseCircle } from "react-icons/io";

interface ModalProps {
	isOpen: boolean;
	title: string;
	content?: React.ReactElement;
	footer?: React.ReactElement;
	onClose: () => void;
	onSubmit: () => void;
	actionLabel: string;
	disable?: boolean;
}

export default function Modal({ isOpen, title, content, footer, onClose, onSubmit, actionLabel, disable }: ModalProps) {
	 const handleClose = () => {
		if (disable) return;

		onClose();
	};

  if (!isOpen) return null;

  return (
    <div className="fixed z-50 inset-0 bg-black/60 flex items-center justify-center">
      <div className="
				bg-gray-900
				p-8
				lg:rounded-md
				w-full
				lg:max-w-2xl
				h-full
				lg:h-auto
			">
				<div className="flex items-center justify-between">
					<h2 className="text-2xl font-semibold">{title}</h2>
					<button onClick={handleClose} className="text-gray-400 hover:text-gray-200 cursor-pointer">
						<IoMdCloseCircle />
					</button>
				</div>
        
        <div className="my-8">{content}</div>

        <div>
					<button onClick={onSubmit} className="bg-white text-black px-3 py-1 text-sm rounded-full hover:bg-gray-200 disabled:opacity-50 cursor-pointer" disabled={disable}>
						{actionLabel}
					</button>
				</div>

				{ footer && (
					<div className="mt-4">
						{footer}
					</div>
				)}
      </div>
    </div>
  );
}
