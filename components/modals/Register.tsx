"use client";

import { useState } from "react";
import Input from "../Input";
import Modal from "../Modal";
import useRegister from "@/hooks/useRegister";
import useLogin from "@/hooks/useLogin";

export default function Register() {
	const login = useLogin();
	const register = useRegister();

	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	const handleRegister = async () => {
		try {
			setIsLoading(true);

			register.onClose();
		} catch (error) {
			console.log(error);
		} finally {
			setIsLoading(false);
		}
	};

	const content = (
		<div className="flex flex-col gap-4">
			<Input
				placeholder="Name"
				value={name}
				onChange={(e) => setName(e.target.value)}
				disable={isLoading}
			/>

			<Input 
				placeholder="Email"
				value={email}
				onChange={(e) => setEmail(e.target.value)}
				disable={isLoading}
			/>

			<Input
				placeholder="Password"
				value={password}
				type="password"
				onChange={(e) => setPassword(e.target.value)}
				disable={isLoading}
			/>
		</div>
	);

	return (
		<div>
			<Modal
				isOpen={register.isOpen}
				onClose={register.onClose}
				title="Register"
				content={content}
				disable={isLoading}
				onSubmit={handleRegister}
				actionLabel="Sign Up"
			/>
		</div>
	);
}
