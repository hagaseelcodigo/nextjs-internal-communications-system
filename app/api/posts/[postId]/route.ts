import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
	{ params }: { params: Promise<{ postId: string }> }
) {
	try {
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
			return NextResponse.json(
				{ message: "Post not found" }, 
				{ status: 404 }
			);
		}

		return NextResponse.json({ post });
	} catch (error) {
		console.error("Error fetching post:", error);
		return NextResponse.json(
			{ message: "Internal Server Error" }, 
			{ status: 500 }
		);
	}
}