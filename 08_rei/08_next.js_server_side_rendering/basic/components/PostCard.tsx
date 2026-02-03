import { Post } from "@/lib/types/post";

type PostCardProps = {
  post: Post;
};
export default function PostCard({ post }: PostCardProps) {
  return (
    <div className="flex gap-4">
      <div className="bg-slate-700 text-white border-b-2">
        <div>
          <span className="text-sm text-blue-600">#{post.userId}</span>
        </div>
        <h2>{post.title}</h2>
        <div className="mt-2 text-white p-4">
          <p>{post.body}</p>
        </div>
      </div>
    </div>
  );
}
