"use client";

import usePost from "@/hooks/usePost";
import Item from "./Item";

interface ListProps {
	postId: string;
	initialData?: any;
}

export default function List({ postId, initialData }: ListProps) {
	const { data } = usePost(postId, initialData);

	return (
		<div>
			{data?.comments?.map((comment: any) => (
				<Item key={comment.id} data={comment} />
			))}
		</div>
	);
}