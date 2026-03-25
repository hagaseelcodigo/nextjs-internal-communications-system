import Header from "@/components/Header";
import List from "@/components/notifications/List";

export default function Notifications() {
	return (
		<div>
			<Header label="Notifications" back />

			<p className="text-gray-400">
				This is the notifications page. Here you will see all your notifications.
			</p>

			<List />
		</div>
	);
}