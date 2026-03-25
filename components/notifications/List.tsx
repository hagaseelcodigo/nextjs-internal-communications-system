"use client";

import useNotifications from "@/hooks/useNotifications";

export default function List() {
	const { data = [] } = useNotifications();

	return (
		<div className="mt-4">
			{data.map((notification: Record<string, any>) => (
				<div
					key={notification.id}
					className="p-4 mb-4 bg-gray-100 rounded-md"
				>
					
					<p className="text-gray-800">{notification.content}</p>

					<small className="text-gray-500">
						{new Date(notification.createdAt).toLocaleString()}
					</small>
				</div>
			))}

			{data.length === 0 && (
				<p className="text-gray-400">You have no notifications.</p>
			)}
		</div>
	);
}