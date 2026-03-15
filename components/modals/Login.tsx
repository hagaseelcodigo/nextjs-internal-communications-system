"use client";

import useLogin from "@/hooks/useLogin";
import { useState } from "react";
import Input from "../Input";
import Modal from "../Modal";
import { signIn } from "next-auth/react";
import useRegister from "@/hooks/useRegister";
import { toast } from "react-hot-toast";

export default function Login() {
	const login = useLogin();
	const register = useRegister();

	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [isLoading, setIsLoading] = useState(false);	

	const handleLogin = async () => {
		try {
			setIsLoading(true);

			await signIn("credentials", {
				email,
				password,
			});

			login.onClose();
		} catch (error) {
			toast.error("Something went wrong during login.");
		} finally {
			setIsLoading(false);
		}
	};

	const handleRegister = () => {
		if (isLoading) return;

		login.onClose();
		register.onOpen();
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

	const footer = (
		<p className="text-center text-sm text-gray-400">
			Don't have an account? 
			<span onClick={handleRegister} className="text-white cursor-pointer ml-1 hover:underline">
				Register
			</span>
		</p>
	);

	return (
		<div>
			<Modal
				isOpen={login.isOpen}
				onClose={login.onClose}
				title="Login"
				content={content}
				footer={footer}
				disable={isLoading}
				onSubmit={handleLogin}
				actionLabel="Sign In"
			/>
		</div>
	);
}
