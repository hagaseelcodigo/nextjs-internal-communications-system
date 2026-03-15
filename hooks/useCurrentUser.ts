import useSWR from "swr";
import get from "@/lib/api";

const useCurrentUser = () => {
	const { data } = useSWR("/api/current-user", get);

	return { data: data?.currentUser };
};

export default useCurrentUser;
