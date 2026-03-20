"use client";

import { useEffect, useState } from "react";
import Input from "../Input";
import Modal from "../Modal";
import { toast } from "react-hot-toast";
import useEditUser from "@/hooks/useEditUser";
import useCurrentUser from "@/hooks/useCurrentUser";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function EditUser() {
	const { data } = useCurrentUser();
	const editUser = useEditUser();
	const router = useRouter();

	const [name, setName] = useState("");
	const [jobTitle, setJobTitle] = useState("");
	const [bio, setBio] = useState("");
	const [isLoading, setIsLoading] = useState(false);	

	useEffect(() => {
		if (data) {
			setName(data.name || "");
			setJobTitle(data.jobTitle || "");
			setBio(data.bio || "");
		}
	}, [data]);

	const handleEditUser = async () => {
		try {
			setIsLoading(true);

			await axios.patch("/api/edit-user", {
				name,
				jobTitle,
				bio
			});

			toast.success("Profile updated successfully!");
			
			editUser.onClose();
			router.refresh();
		} catch (error: any) {
			console.log(error);
			toast.error(`Something went wrong during profile update: ${error.response?.data?.message}`);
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
				placeholder="Job Title"
				value={jobTitle}
				onChange={(e) => setJobTitle(e.target.value)}
				disable={isLoading}
			/>
			<Input 
				placeholder="Bio"
				value={bio}
				onChange={(e) => setBio(e.target.value)}
				disable={isLoading}
			/>
		</div>
	);

	return (
		<div>
			<Modal
				isOpen={editUser.isOpen}
				onClose={editUser.onClose}
				title="Edit Profile"
				content={content}
				disable={isLoading}
				onSubmit={handleEditUser}
				actionLabel="Save Changes"
			/>
		</div>
	);
}
