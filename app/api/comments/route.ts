import { isAuth } from "@/lib/isAuth";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
	try {
		const { content } = await request.json();		

		if (!content || typeof content !== "string") {
			return NextResponse.json(
				{ message: "Content is required and must be a string" }, 
				{ status: 400 }
			);
		}		

		const postId = request.nextUrl.searchParams.get("postId");

		if (!postId) {
			return NextResponse.json(
				{ message: "Post ID is required" }, 
				{ status: 400 }
			);
		}

		const currentUser = await isAuth();

		if (!currentUser) {
			return NextResponse.json(
				{ message: "Unauthorized" }, 
				{ status: 401 }
			);
		}

		const comment = await prisma.comment.create({
			data: {
				content,
				postId,
				userId: currentUser.id
			},
			include: {
				user: true,
			}
		});

		try {
			await prisma.notification.create({
				data: {
					content: `${currentUser.name} commented on your post.`,
					userId: currentUser.id,
				},
			});

			await prisma.user.update({
				where: {
					id: currentUser.id,
				},
				data: {
					hasNotifications: true,
				},
			});
		} catch (error) {
			console.error("Error creating notification:", error);
		}

		return NextResponse.json(comment, { status: 201 });
	} catch (error) {
		console.error("Error creating comment:", error);
		return NextResponse.json(
			{ message: "Internal Server Error" }, 
			{ status: 500 }
		);
	}
}