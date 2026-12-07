"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "@/components/Lightbox";

export default function ProjectGallery({ project }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const allImages = [project.heroImage, ...(project.galleryImages || [])].filter(Boolean);

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextLightbox = () => {
    setLightboxIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevLightbox = () => {
    setLightboxIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  const currentImage = lightboxIndex !== null ? allImages[lightboxIndex] : null;
  const cityLabel = project.location.split(",").slice(0, 2).join(", ");

  return (
    <>
      <div className="grid sm:grid-cols-2 gap-5" role="list" aria-label="Project gallery">
        {(project.galleryImages || []).map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => openLightbox(index + 1)}
            className="group relative aspect-[4/3] rounded-[2px] overflow-hidden bg-stone-100 border border-stone-200/80 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:ring-offset-2 text-left cursor-pointer"
            aria-label={`View ${project.name} gallery view ${index + 1} in lightbox`}
          >
            <Image
              src={image}
              alt={`${project.name} — architectural view ${index + 1}`}
              fill
              unoptimized
              className="object-cover img-hover-smooth"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)]"
              aria-hidden="true"
            />
            <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-white opacity-0 group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] translate-y-1 group-hover:translate-y-0 text-xs font-semibold uppercase tracking-wider">
              <span>Inspect Plate</span>
              <span>0{index + 1}</span>
            </div>
          </button>
        ))}
      </div>

      <Lightbox
        isOpen={lightboxIndex !== null}
        onClose={closeLightbox}
        onPrev={allImages.length > 1 ? prevLightbox : undefined}
        onNext={allImages.length > 1 ? nextLightbox : undefined}
        image={currentImage}
        alt={`${project.name} — architectural photograph ${lightboxIndex !== null ? lightboxIndex + 1 : ""}`}
        caption={`${project.name} — View ${lightboxIndex !== null ? lightboxIndex + 1 : ""} of ${allImages.length}`}
        project={project.category}
        location={cityLabel}
      />
    </>
  );
}
