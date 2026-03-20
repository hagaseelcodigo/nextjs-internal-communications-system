import useSWR from "swr";
import get from "@/lib/api";

const usePosts = (userId?: string) => {
	const { data, mutate } = useSWR(userId ? `/api/posts?userId=${userId}` : "/api/posts", get);

	return { data: data?.posts, mutate };
};

export default usePosts;
