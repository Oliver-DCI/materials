import { Photo } from "@/lib /types/photo";
import Image from "next/image";
import { use } from "react";
import React from "react";

type PhotosGridProsp = {
  photosPromises: Promise<Photo[]>;
};

export default function PhotosGrid({ photosPromises }: PhotosGridProsp) {
  // ### Daten Holen
  const photos: Photo[] = use(photosPromises);
  // ### mapen map()
  return (
    <div className="columns-2 md:columns-4 gap-2">
      {photos.map((photo) => (
        <div key={photo.id} className="mb-2 break-inside-avoid">
          <Image
            src={photo.download_url}
            alt={photo.author}
            width={400}
            height={400}
            className="w-full rounded-2xl object-cover"
          />
        </div>
      ))}
    </div>
  );
}

// Alternative Lösung
/* 

<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {photos.map((photo) => (
        <div key={photo.id} className="relative aspect-square md:aspect-video">
          <Image
            src={photo.download_url}
            alt={photo.author}
            fill
            className="object-cover rounded-2xl"
          />
        </div>
      ))}
    </div>
*/

/* 
 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {photos.map((photo) => (
        <div key={photo.id} className=" h-40">
          <Image
            src={photo.download_url}
            alt={photo.author}
            width={400}
            height={400}
            className="object-contain rounded-2xl mb-2"
          />
        </div>
      ))}
    </div> 
*/
