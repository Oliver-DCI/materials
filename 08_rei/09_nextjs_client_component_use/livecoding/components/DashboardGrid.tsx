import CommentCard from "./ComponentCard";
import PhotosCard from "./PhotosCard";
import TodoCard from "./TodoCard";

export default function DashboardGrid() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
      <TodoCard />
      <CommentCard />
      <PhotosCard />
    </section>
  );
}
