// components/TodoCard.tsx
import { getComments } from "@/lib /api/comments";
import { FileText } from "lucide-react";

export default async function CommentCard() {
  const comments = await getComments();
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <div className="flex items-center  gap-6">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Site Comments
            </p>
            <h3 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">
              {comments.length}
            </h3>
          </div>
          <div>hier kommt noch ....</div>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-500">
          <FileText size={24} />
        </div>
      </div>
    </div>
  );
}
