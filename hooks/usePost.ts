import useSWR from "swr";
import get from "@/lib/api";

const usePost = (postId: string, initialData?: any) => {
	const { data, mutate } = useSWR(`/api/posts/${postId}`, get, { fallbackData: initialData });

	return { data: data?.post, mutate };
};

export default usePost;
