import List from "@/components/comments/List";
import Header from "@/components/Header";
import Form from "@/components/posts/Form";
import Item from "@/components/posts/Item";
import { prisma } from "@/lib/prisma";

export default async function Post({
  params,
}: {
  params: Promise<{ postId: string }>;
}) {
  const { postId } = await params;
	
	const post = await prisma.post.findUnique({
		where: { id: postId },
		include: {
			user: true,
			comments: {
				include: {
					user: true,
				},
				orderBy: { createdAt: "desc" },
			},
		}
	});

	if (!post) {
		return (
			<div>
				<Header label="Post not found" back />

				<p className="text-gray-400">
					The post you are looking for does not exist.
				</p>
			</div>
		);
	}

	return (
		<div>
			<Header label={`Post: ${post?.user?.name}`} back />

			<Item 
				key={post.id} 
				postId={post.id}
			/>

			<Form placeholder="Write a comment..." postId={post.id} isComment />

			<List postId={post.id} initialData={post} />
		</div>
	)
}