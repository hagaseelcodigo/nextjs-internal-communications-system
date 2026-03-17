export default function JobTitle({ jobTitle }: { jobTitle: string }) {
	return (
		<div className="h-32 bg-orange-500 mb-4 rounded-md relative">
				<p className="text-5xl absolute bottom-4 left-4 text-white truncate text-shadow">
					{jobTitle || "No job title provided"}
				</p>
		</div>
	);
}
