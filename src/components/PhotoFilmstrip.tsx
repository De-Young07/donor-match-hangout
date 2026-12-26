import React, { useEffect, useRef, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, MapPin, Maximize2, X } from 'lucide-react';
import type { AchievementPhoto } from '../data/hangout.config';

interface PhotoFilmstripProps {
  photos: AchievementPhoto[];
}

type CategoryFilter = 'All' | AchievementPhoto['categoryTag'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'National Grant',
  'Awareness Walk',
  'Community Drive',
  'Ecosystem & Tech',
];

export const PhotoFilmstrip: React.FC<PhotoFilmstripProps> = ({ photos }) => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const filteredPhotos =
    activeFilter === 'All' ? photos : photos.filter((p) => p.categoryTag === activeFilter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredPhotos.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, filteredPhotos.length]);

  const scrollByCards = (direction: -1 | 1) => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({
      left: direction * 340,
      behavior: 'smooth',
    });
  };

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section id="photo-gallery" className="py-16 sm:py-24 relative border-t border-gold-300/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ruby-900/90 border border-gold-300/35 text-gold-300 text-xs font-bold uppercase tracking-wider mb-3">
              <Camera className="w-3.5 h-3.5" />
              <span>2025-2026 Milestone Exhibition</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-ivory tracking-tight">
              Moments That Built the <span className="text-gold-300">Movement</span>
            </h2>
            <p className="text-sm sm:text-base text-ivory/80 mt-2.5 leading-relaxed">
              From street awareness walks at UITH Ilorin and Ibadan to community blood drives, Top-20 pitchathon
              honors, and the Federal Ministry of Education S-VCG Cohort 2 national stage.
            </p>
          </div>

          {/* Desktop filmstrip navigation arrows */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              className="w-10 h-10 rounded-full bg-ruby-900/85 border border-gold-300/35 hover:border-gold-300 flex items-center justify-center text-ivory transition"
              aria-label="Scroll gallery left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              className="w-10 h-10 rounded-full bg-ruby-900/85 border border-gold-300/35 hover:border-gold-300 flex items-center justify-center text-ivory transition"
              aria-label="Scroll gallery right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {CATEGORIES.map((cat) => {
            const selected = cat === activeFilter;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveFilter(cat);
                  setLightboxIndex(null);
                }}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition ${
                  selected
                    ? 'btn-gold'
                    : 'bg-ruby-900/70 border border-gold-300/25 text-ivory/85 hover:border-gold-300/60'
                }`}
              >
                {cat === 'All' ? `All Moments (${photos.length})` : cat}
              </button>
            );
          })}
        </div>

        {/* Tactile CSS Scroll-Snap Cinema Filmstrip */}
        <div
          ref={scrollerRef}
          className="mt-7 flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {filteredPhotos.map((photo, idx) => (
            <article
              key={photo.id}
              onClick={() => setLightboxIndex(idx)}
              className="group gala-card snap-start shrink-0 w-[285px] sm:w-[330px] rounded-3xl overflow-hidden cursor-pointer flex flex-col justify-between transition hover:border-gold-300/75"
            >
              <div>
                <div className="relative h-64 sm:h-72 overflow-hidden bg-ruby-950">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ruby-950 via-ruby-950/40 to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-ruby-950/85 border border-gold-300/40 text-gold-200 text-[11px] font-bold">
                    {photo.categoryTag}
                  </span>
                  <span
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-ruby-950/80 border border-gold-300/35 flex items-center justify-center text-ivory opacity-85 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-gold-300" />
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gold-300">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{photo.locationLabel}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-ivory mt-1.5 leading-snug">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-ivory/80 mt-2 leading-relaxed line-clamp-3">{photo.caption}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Full-Screen Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-3xl w-full gala-card rounded-3xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full bg-ruby-950/90 border border-gold-300/40 flex items-center justify-center text-ivory hover:text-gold-300"
              aria-label="Close photo view"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-black max-h-[68vh] flex items-center justify-center">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-gold-300">
                  {activePhoto.categoryTag} • {activePhoto.locationLabel}
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-ivory mt-1">{activePhoto.title}</h3>
                <p className="text-xs sm:text-sm text-ivory/85 mt-1">{activePhoto.caption}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length)
                  }
                  className="px-3 py-2 rounded-xl bg-ruby-900 border border-gold-300/35 hover:border-gold-300 text-xs font-bold text-ivory flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)}
                  className="px-3 py-2 rounded-xl bg-ruby-900 border border-gold-300/35 hover:border-gold-300 text-xs font-bold text-ivory flex items-center gap-1"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
