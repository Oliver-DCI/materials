import { Post } from "@/lib/types/post";

type PostCardProps = {
  post: Post;
};
export default function PostCard({ post }: PostCardProps) {
  return (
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
  );
}
