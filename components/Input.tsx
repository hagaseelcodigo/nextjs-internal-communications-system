interface InputProps {
	placeholder?: string;
	value?: string;
	type?: string;
	disable?: boolean;
	onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function Input({ placeholder, value, type, disable, onChange }: InputProps) {
	return <input
		className="text-white border border-gray-700 rounded-md p-2"
		placeholder={placeholder}
		value={value}
		type={type}
		disabled={disable}
		onChange={onChange}
	/>;
}
