import { prisma } from "@/lib/prisma";
import { isAuth } from "@/lib/isAuth";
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

		const currentUser = await isAuth();

		if (!currentUser) {
			return NextResponse.json(
				{ message: "Unauthorized" }, 
				{ status: 401 }
			);
		}

		const post = await prisma.post.create({
			data: {
				content,
				userId: currentUser.id
			},
		});

		return NextResponse.json(post, { status: 201 });
	} catch (error) {
		console.error("Error creating post:", error);
		return NextResponse.json(
			{ message: "Internal Server Error" }, 
			{ status: 500 }
		);
	}
}

export async function GET(request: NextRequest) {
	try {
		const userId = request.nextUrl.searchParams.get("userId");

		const posts = await prisma.post.findMany({
			where: userId ? { userId } : {},
			take: 48,
			orderBy: { createdAt: "desc" },
			include: {
				user: true,
				comments: true,
			}
		});

		return NextResponse.json({ posts });
	} catch (error) {
		console.error("Error fetching posts:", error);
		return NextResponse.json(
			{ message: "Internal Server Error" }, 
			{ status: 500 }
		);
	}
}