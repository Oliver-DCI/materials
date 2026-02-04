import { Suspense } from "react";
import InteractiveComments from "@/components/InteractiveComments";
import { getComments } from "@/lib /api/comments";

export default function CommentPage() {
  // Wir starten den Fetch, warten aber NICHT (kein await).
  const commentsPromise = getComments();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">
        Dashboard: Comments & Interaktion
      </h1>

      {/* 
       ### Suspense fängt die Wartezeit auf
        */}
      <Suspense
        fallback={
          <div className="h-20 w-full bg-gray-200 animate-pulse rounded-lg" />
        }
      >
        {/* 
        ### Wir reichen das Promise als Prop weiter 
        ### InteractiveList  ist nur ein Platzhalte zum Studiumzweck
        */}
        <InteractiveComments comments={commentsPromise} />
      </Suspense>
    </main>
  );
}
