import PostCard from "@/components/PostCard";
import { getPostData } from "@/lib/api/posts";

export default async function PostPage() {
  // ## hier rufen wir unsere °Dten aus dem Ordenr /lib/api/Post
  const posts = await getPostData();

  return (
    <div>
      <p className="text-2xl font-bold text-center p-4 bg-amber-200 rounded-xl">
        Totals Post: {posts.length}
      </p>
      <div>
        {posts.slice(0, 12).map((post) => (
          <PostCard post={post} key={post.id} />
        ))}
      </div>
    </div>
  );
}
