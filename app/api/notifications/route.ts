import { isAuth } from "@/lib/isAuth";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
	try {
		const currentUser = await isAuth();

		if (!currentUser) {
			if (!currentUser) {
				return NextResponse.json(
					{ message: "Unauthorized" },
					{ status: 401 }
				);
			}
		}

		const notifications = await prisma.notification.findMany({
			where: {
				userId: currentUser.id,
			},
			orderBy: {
				createdAt: "desc",
			},
		});

		await prisma.user.update({
			where: {
				id: currentUser.id,
			},
			data: {
				hasNotifications: false,
			},
		});

		return NextResponse.json(notifications);
	} catch (error) {
		console.error("Error fetching notifications:", error);
		return NextResponse.json(
			{ message: "Internal Server Error" },
			{ status: 500 }
		);
	}
}