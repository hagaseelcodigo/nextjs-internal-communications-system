import { isAuth } from "@/lib/isAuth";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  req: Request,
) {
  try {
		const currentUser = await isAuth();

		const { name, jobTitle, bio } = await req.json();

		if (!name && !jobTitle && !bio) {
			return new Response("Missing fields", { status: 400 });
		}

		if (!currentUser) {
			return new Response("Unauthorized", { status: 401 });
		}

		await prisma.user.update({
			where: { id: currentUser.id },
			data: {
				name,
				jobTitle,
				bio,
			},
		});

		return new Response("User updated successfully", { status: 200 });

	} catch (error) {
		return new Response("Failed to update user", { status: 500 });
	}
}