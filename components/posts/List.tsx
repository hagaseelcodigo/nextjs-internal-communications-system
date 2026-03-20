"use client";

import usePosts from "@/hooks/usePosts";
import Item from "./Item";

interface ListProps {
	userId?: string;
}

export default function List({ userId }: ListProps) {
	const { data = [] } = usePosts(userId);

	return (
		<div className="mt-8">
			{data.map((post: Record<string, any>) => (
				<Item 
					key={post.id} 
					data={post}
					userId={userId}
				/>
			))}
		</div>
	);
}