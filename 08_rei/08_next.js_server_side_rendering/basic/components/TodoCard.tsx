type TodoCardProps = {
  title: string;
  completed: boolean;
  id: number;
};

export default function TodoCard({ title, completed, id }: TodoCardProps) {
  return (
    <div
      className={`p-4 rounded-xl border transition-all ${
        completed
          ? "bg-emerald-50/50 border-emerald-200 opacity-80"
          : "bg-white border-slate-200 shadow-sm hover:shadow-md"
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Status-Icon */}
        <div
          className={`mt-1 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
            completed
              ? "bg-emerald-500 border-emerald-500 text-white"
              : "border-slate-300 shadow-inner"
          }`}
        >
          {completed && <span>✓</span>}
        </div>

        <div>
          <span
            className={`text-sm font-semibold block ${
              completed ? "line-through text-slate-400" : "text-slate-800"
            }`}
          >
            {title}
          </span>
        </div>
      </div>
    </div>
  );
}
