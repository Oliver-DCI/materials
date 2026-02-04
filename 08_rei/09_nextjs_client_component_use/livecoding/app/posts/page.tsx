import { getPost } from "@/lib /api/posts";
import { Post } from "@/lib /types/post";

export default async function PostPage() {
  const posts: Post[] = await getPost();

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <header className="mb-12">
        <h1 className="text-4xl font-bold text-slate-100 mb-2">
          Community Posts
        </h1>
        <p className="text-slate-400">
          Direkt vom Server gerendert via JSONPlaceholder
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.id}
            className="group p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-blue-500/50 transition-all duration-300 shadow-xl"
          >
            <span className="text-xs font-mono text-blue-400 mb-3 block">
              Post #{post.id}
            </span>
            <h2 className="text-xl font-semibold text-slate-100 mb-3 group-hover:text-blue-400 transition-colors capitalize">
              {post.title}
            </h2>
            <p className="text-slate-400 leading-relaxed line-clamp-3 text-sm">
              {post.body}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
