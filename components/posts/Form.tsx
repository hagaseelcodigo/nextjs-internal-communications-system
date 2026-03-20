"use client";

import useCurrentUser from "@/hooks/useCurrentUser";
import usePosts from "@/hooks/usePosts";
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";

interface FormProps {
	placeholder: string;
	postId?: string;
	isComment?: boolean;
}

export default function Form({ placeholder, postId, isComment }: FormProps) {
	const { data } = useCurrentUser();
	const { mutate: mutatePost } = usePosts();
	const [content, setContent] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	const handleSubmit = async () => {
		try {
			setIsLoading(true);

			await axios.post("/api/posts", {
				content,
				postId,
			});

			toast.success(isComment ? "Comment created" : "Post created");
			setContent("");

			mutatePost();
		} catch (error: any) {
			toast.error(`Something went wrong: ${error.response?.data?.message}`);
		} finally {
			setIsLoading(false);
		}
	};

	if (!data) return null;

	return (
		<div className="mt-4">
			<textarea
				disabled={isLoading}
				onChange={(e) => setContent(e.target.value)}
				value={content}
				placeholder={placeholder}
				className="w-full focus:ring-0 focus:outline-none bg-gray-900 rounded-md disabled:opacity-50 mb-2 p-2"
				rows={4}
			></textarea>

			<button onClick={handleSubmit} className="bg-white text-black px-3 py-1 text-sm rounded-full hover:bg-gray-200 disabled:opacity-50 cursor-pointer" disabled={isLoading || content.trim() === ""}>
				{isComment ? "Comment" : "Post"}
			</button>
		</div>
	);
}