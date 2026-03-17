"use client";

import useCurrentUser from "@/hooks/useCurrentUser";
import useEditUser from "@/hooks/useEditUser";

export default function Bio({ bio, userId }: { bio: string, userId: string }) {
	const { data } = useCurrentUser();

	const isOwner = data?.id === userId;

	const editUser = useEditUser();

	return (
		<div className="flex items-start justify-between px-4">
			<p className="text-xs text-gray-400">
				{bio || "No bio provided"}
			</p>

			{ isOwner && (
				<button 
					className="bg-white text-black px-3 py-1 text-sm rounded-full hover:bg-gray-200 disabled:opacity-50 cursor-pointer"
					onClick={editUser.onOpen}
				>
					Edit Profile
				</button>
			)}
		</div>
	);
}
