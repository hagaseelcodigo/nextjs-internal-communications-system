"use client";

import { useRouter } from "next/navigation";
import { FaUser } from "react-icons/fa";

interface ItemProps {
 data: Record<string, any>;
}

export default function Item({ data }: ItemProps) {
	const router = useRouter();

	const handleUserClick = (e: React.MouseEvent) => {
		e.stopPropagation();
		router.push(`/user/${data.user.id}`);
	}

	return (
		<div className="p-4 mb-4 hover:bg-gray-900 border border-gray-700 transition-colors rounded-md cursor-pointer max-w-2xl">			
			<p className="flex items-center justify-between">
				<span onClick={handleUserClick} className="flex items-center gap-2 text-gray-200">
					<FaUser />
					<span className="font-semibold">{data.user.name}</span>
				</span>

				<span className="block mt-2 text-sm text-gray-500">
					{new Date(data.createdAt).toLocaleString()}
				</span>
			</p>

			<p className="mt-2 text-gray-300">
				{data.content}				
			</p>
		</div>
	);
}