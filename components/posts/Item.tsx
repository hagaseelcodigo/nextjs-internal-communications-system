import useLogin from "@/hooks/useLogin";
import { useRouter } from "next/navigation";
import { BiSolidComment, BiSolidLike } from "react-icons/bi";
import { FaUser } from "react-icons/fa";

interface ItemProps {
 data: Record<string, any>;
 userId?: string;
}

export default function Item({ data, userId }: ItemProps) {
	const router = useRouter();
	const login = useLogin();

	const handlePostClick = () => {
		router.push(`/posts/${data.id}`);
	};

	const handleUserClick = (e: React.MouseEvent) => {
		e.stopPropagation();
		router.push(`/user/${data.user.id}`);
	}

	const handleCommentClick = (e: React.MouseEvent) => {
		e.stopPropagation();
		
		login.onOpen();
	}

	const handleLikeClick = (e: React.MouseEvent) => {
		e.stopPropagation();
		
		login.onOpen();
	}

	return (
		<div 
			onClick={handlePostClick}
			className="p-4 mb-4 hover:bg-gray-900 border border-gray-700 transition-colors rounded-md cursor-pointer max-w-2xl"
		>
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

			<div className="flex gap-4 items-center justify-end">
				<span className="flex items-center gap-1 text-gray-700 hover:text-orange-500" onClick={handleCommentClick}>
					<BiSolidComment /> {data.comments?.length || 0}
				</span>
				<span className="flex items-center gap-1 text-gray-700 hover:text-orange-500" onClick={handleLikeClick}>
					<BiSolidLike /> {data.likes?.length || 0}
				</span>
			</div>
		</div>
	);
}