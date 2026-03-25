import Header from "@/components/Header";
import Form from "@/components/posts/Form";
import List from "@/components/posts/List";

export default function Home() {
  return (
    <div>
      <Header label="Timeline" />

      <p className="text-gray-400 mb-4">
        This is the timeline page. Here you will see all the posts from your
        colleagues.
      </p>

      <Form placeholder="What's on your mind?" />

      <List />
    </div>
  );
}
