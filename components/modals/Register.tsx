"use client";

import { useState } from "react";
import Input from "../Input";
import Modal from "../Modal";
import useRegister from "@/hooks/useRegister";
import useLogin from "@/hooks/useLogin";
import axios from "axios";
import { toast } from "react-hot-toast";
import { signIn } from "next-auth/react";

export default function Register() {
	const login = useLogin();
	const register = useRegister();

	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	const handleLogin = () => {
		if (isLoading) return;

		register.onClose();
		login.onOpen();
	};

	const handleRegister = async () => {
		try {
			setIsLoading(true);

			await axios.post("/api/register", {
				name,
				email,				
				password,
			});

			toast.success("Registration successful!");

			await signIn("credentials", {
				email,
				password,
			});

			register.onClose();
		} catch (error) {
			toast.error("Something went wrong during registration.");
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

	const footer = (
		<p className="text-center text-sm text-gray-400">
			Already have an account? 
			<span onClick={handleLogin} className="text-white cursor-pointer ml-1 hover:underline">
				Login
			</span>
		</p>
	);

	return (
		<div>
			<Modal
				isOpen={register.isOpen}
				onClose={register.onClose}
				title="Register"
				content={content}
				footer={footer}
				disable={isLoading}
				onSubmit={handleRegister}
				actionLabel="Sign Up"
			/>
		</div>
	);
}
