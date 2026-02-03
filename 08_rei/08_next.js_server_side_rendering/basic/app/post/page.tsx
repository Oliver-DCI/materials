import PostCard from "@/components/PostCard";
import { getPostData } from "@/lib/api/posts";

export default async function PostPage() {
  // ## hier rufen wir unsere °Dten aus dem Ordenr /lib/api/Post
  const posts = await getPostData();

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <header className="mb-12">
        <h1 className="text-4xl font-bold text-slate-200 mb-2">
          Community Posts
        </h1>
        <p className="text-slate-400">
          Direkt vom Server gerendert via JSONPlaceholder
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.slice(0, 10).map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
