import { isAuth } from "@/lib/isAuth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PATCH(
  req: Request,
) {
	try {
		const currentUser = await isAuth();

		if (!currentUser) {
			return NextResponse.json(
				{ message: "Unauthorized" },
				{ status: 401 }
			);
		}

		const { name, jobTitle, bio } = await req.json();

		if (!name || !jobTitle || !bio) {
			return NextResponse.json(
				{ message: "Missing fields" }, 
				{ status: 400 }
			);
		}	

		await prisma.user.update({
			where: { id: currentUser.id },
			data: {
				name,
				jobTitle,
				bio,
			},
		});

		return NextResponse.json(
			{ message: "User updated successfully" },
			{ status: 200 }
		);
	} catch (error) {
		console.error("Error updating user:", error);
		return NextResponse.json(
			{ message: "Internal Server Error" },
			{ status: 500 }
		);
	}
}