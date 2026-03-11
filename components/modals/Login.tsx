"use client";

import useLogin from "@/hooks/useLogin";
import { useState } from "react";
import Input from "../Input";
import Modal from "../Modal";

export default function Login() {
	const login = useLogin();

	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	const handleLogin = async () => {
		try {
			setIsLoading(true);

			login.onClose();
		} catch (error) {
			console.log(error);
		} finally {
			setIsLoading(false);
		}
	};

	const content = (
		<div className="flex flex-col gap-4">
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
				isOpen={login.isOpen}
				onClose={login.onClose}
				title="Login"
				content={content}
				disable={isLoading}
				onSubmit={handleLogin}
				actionLabel="Sign In"
			/>
		</div>
	);
}
