import PhotosGrid from "@/components/PhotosGrid";
import { getPhotos } from "@/lib /api/photos";
import { Suspense } from "react";

// ### Unsere gefetchten Daten holen, mittels der Get-Funktion
// ### 1.<suspence>
// ### 1.1 FallbacK:
// ### 2. schicken wir als Prosp zum anzeigen
export default function PhotosPage() {
   // ## Daten wurden gefetcht.
  const photosPromises = getPhotos();

  return (
    <section>
      <h2 className="text-xl font-bold mb-6">Photos</h2>

      <Suspense
        fallback={
          <div className="h-20 w-full bg-gray-200 animate-pulse rounded-lg" />
        }
      >
        <PhotosGrid photosPromises={photosPromises} />
      </Suspense>
    </section>
  );
}
