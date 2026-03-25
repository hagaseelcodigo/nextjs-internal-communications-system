import { getServerSession } from "next-auth/next";
import { prisma } from "./prisma";
import { authOptions } from "./auth";

export async function isAuth() {
	const session = await getServerSession(authOptions);

	if (!session?.user?.email) {
		return null;
	}

	const currentUser = await prisma.user.findUnique({
		where: { email: session.user.email },
		select: {
			id: true,
			name: true,
			jobTitle: true,
			bio: true,
			hasNotifications: true,
		},
	});

	return currentUser ?? null;
}