import Header from "@/components/Header";
import List from "@/components/posts/List";
import Bio from "@/components/user/Bio";
import JobTitle from "@/components/user/JobTitle";
import { prisma } from "@/lib/prisma";

export default async function User({
	params,
}: {
	params: Promise<{ userId: string }>;
}) {
	const { userId } = await params;

	const user = await prisma.user.findUnique({
		where: { id: userId },
		select: {
			id: true,
			name: true,
			jobTitle: true,
			bio: true,
		},
	});

	return (
		<div>
			<Header label={user?.name || ""} back />

			<JobTitle jobTitle={user?.jobTitle || ""} />

			<Bio bio={user?.bio || ""} userId={userId} />

			<List userId={userId} />
		</div>
	);
}