import { create } from "zustand";

interface EditUserState {
	isOpen: boolean;
	onOpen: () => void;
	onClose: () => void;
}

const useEditUser = create<EditUserState>((set) => ({
	isOpen: false,
	onOpen: () => set({ isOpen: true }),
	onClose: () => set({ isOpen: false })
}));

export default useEditUser;