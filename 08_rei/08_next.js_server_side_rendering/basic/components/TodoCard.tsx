type TodoCardProps = {
  id: number;
  title: string;
  completed: boolean;
};
export default function TodoCard({ id, title, completed }: TodoCardProps) {
  return (
    <article>
      <div
        key={id}
        className={`p-2  bg-amber-100 border rounded ${
          completed ? "bg-green-400" : "bg-gray-50"
        }`}
      >
        <h2>{title}</h2>
      </div>
    </article>
  );
}
