import get from "@/lib/api";
import useSWR from "swr";

const useNotifications = () => {
	const { data } = useSWR('/api/notifications', get);

	return { data };
};

export default useNotifications;