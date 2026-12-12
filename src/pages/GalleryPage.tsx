import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  FEATURED_MOMENTS,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  NavigateOptions,
  SCHOOL_IMAGES,
} from '../data/schoolData';
import { SchoolImage } from '../components/SchoolImage';

interface GalleryPageProps {
  onNavigate: (opts: NavigateOptions) => void;
}

interface LightboxPhoto {
  src: string;
  alt: string;
  caption: string;
  categoryLabel: string;
  dateLabel: string;
}

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [lightboxState, setLightboxState] = useState<{
    list: LightboxPhoto[];
    index: number;
  } | null>(null);
  const touchStartX = useRef<number>(0);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.categories.includes(activeFilter));
  }, [activeFilter]);

  const closeLightbox = useCallback(() => {
    setLightboxState(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxState((prev) => {
      if (!prev || prev.list.length === 0) return prev;
      return {
        ...prev,
        index: (prev.index - 1 + prev.list.length) % prev.list.length,
      };
    });
  }, []);

  const showNext = useCallback(() => {
    setLightboxState((prev) => {
      if (!prev || prev.list.length === 0) return prev;
      return {
        ...prev,
        index: (prev.index + 1) % prev.list.length,
      };
    });
  }, []);

  useEffect(() => {
    if (!lightboxState) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lightboxState, closeLightbox, showPrev, showNext]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentPhoto = lightboxState ? lightboxState.list[lightboxState.index] : null;

  return (
    <main id="gallery-top" className="flex-1 flex flex-col">
      {/* PAGE HERO: Photo Collage */}
      <section className="relative bg-primary text-pure-white overflow-hidden py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Left: Hero Copy */}
            <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md z-10">
              <span className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-deep-navy-blue/80 border border-golden-yellow/50 text-golden-yellow font-label text-label-md uppercase tracking-wider">
                <span
                  className="material-symbols-outlined text-[16px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  photo_library
                </span>
                PHOTO GALLERY
              </span>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-pure-white text-balance">
                Moments That Make Our Journey Special
              </h1>

              <p className="font-body text-body-md md:text-body-lg text-soft-light-blue max-w-prose text-pretty">
                Explore the memories, celebrations, activities and everyday experiences of Sri Vaishnavi High School.
              </p>

              <div className="pt-gutter-xs flex flex-wrap items-center gap-gutter-md">
                <button
                  type="button"
                  onClick={() => scrollToSection('photo-gallery')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent text-on-accent font-label text-label-lg tracking-wide shadow-md transition-colors duration-state-change ease-state-change hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white"
                >
                  <span>BROWSE PHOTOS</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_downward
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('featured-moments')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-soft-light-blue/40 text-pure-white font-label text-label-lg tracking-wide transition-colors duration-state-change ease-state-change hover:bg-royal-blue/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white"
                >
                  <span>FEATURED MOMENTS</span>
                </button>
              </div>
            </div>

            {/* Right: Collage of Authentic School Photographs */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-6 gap-gutter-sm">
                <div className="col-span-3 row-span-2 rounded-lg overflow-hidden border border-royal-blue/60 shadow-lg bg-deep-navy-blue">
                  <SchoolImage
                    src={SCHOOL_IMAGES.independenceDay}
                    alt="Independence Day flag hoisting ceremony in the school courtyard"
                    fallbackLabel="Independence Day"
                    className="w-full h-56 sm:h-64 object-cover object-center"
                  />
                </div>
                <div className="col-span-3 rounded-lg overflow-hidden border border-royal-blue/60 shadow-lg bg-deep-navy-blue">
                  <SchoolImage
                    src={SCHOOL_IMAGES.sankrantiRangoli}
                    alt="Sankranti celebration with students, teachers, and rangoli"
                    fallbackLabel="Sankranti"
                    className="w-full h-28 sm:h-32 object-cover object-center"
                  />
                </div>
                <div className="col-span-3 rounded-lg overflow-hidden border border-royal-blue/60 shadow-lg bg-deep-navy-blue">
                  <SchoolImage
                    src={SCHOOL_IMAGES.sunlitClassroom}
                    alt="Students studying in a sunlit classroom"
                    fallbackLabel="Classroom"
                    className="w-full h-24 sm:h-28 object-cover object-center"
                  />
                </div>
                <div className="col-span-2 rounded-lg overflow-hidden border border-royal-blue/60 shadow-lg bg-deep-navy-blue">
                  <SchoolImage
                    src={SCHOOL_IMAGES.bathukammaFloral}
                    alt="Bathukamma floral celebration at school"
                    fallbackLabel="Bathukamma"
                    className="w-full h-28 object-cover object-center"
                  />
                </div>
                <div className="col-span-2 rounded-lg overflow-hidden border border-royal-blue/60 shadow-lg bg-deep-navy-blue">
                  <SchoolImage
                    src={SCHOOL_IMAGES.mathMuseum}
                    alt="Students presenting Mathematics Day projects"
                    fallbackLabel="Mathematics Day"
                    className="w-full h-28 object-cover object-center"
                  />
                </div>
                <div className="col-span-2 rounded-lg overflow-hidden border border-royal-blue/60 shadow-lg bg-deep-navy-blue">
                  <SchoolImage
                    src={SCHOOL_IMAGES.tribalMuseum}
                    alt="Students on an educational excursion to Tribal Museum"
                    fallbackLabel="Excursion"
                    className="w-full h-28 object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1 & 2: MASONRY PHOTO GALLERY WITH CATEGORY FILTERING */}
      <section id="photo-gallery" className="bg-surface-soft py-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          {/* Header & Photo Count */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                CAMPUS MEMORIES
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                School Photo Gallery
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Filter by occasion or campus life, and click any photograph to view it in full size.
              </p>
            </div>
            <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded-full bg-surface border border-outline-variant shadow-sm self-start md:self-auto">
              <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">
                collections
              </span>
              <span className="font-label text-label-md text-primary tabular-nums">
                Showing {filteredItems.length} {filteredItems.length === 1 ? 'photo' : 'photos'}
              </span>
            </div>
          </div>

          {/* Category Filter Buttons */}
          <div role="tablist" aria-label="Photo gallery categories" className="flex flex-wrap items-center gap-gutter-sm">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(cat.id)}
                  className={
                    active
                      ? 'px-gutter-md py-2 rounded-full font-label text-label-md bg-primary text-on-primary shadow-sm transition-colors duration-state-change ease-state-change whitespace-nowrap'
                      : 'px-gutter-md py-2 rounded-full font-label text-label-md bg-surface text-on-surface border border-outline-variant hover:border-secondary hover:text-secondary transition-colors duration-state-change ease-state-change whitespace-nowrap'
                  }
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Masonry-Style Responsive Image Gallery */}
          {filteredItems.length > 0 ? (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-gutter-lg space-y-gutter-lg">
              {filteredItems.map((item, idx) => (
                <article
                  key={item.id}
                  className="break-inside-avoid rounded-lg bg-surface border border-outline-variant overflow-hidden shadow-sm transition-shadow duration-state-change hover:shadow-md group"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState({
                        list: filteredItems,
                        index: idx,
                      })
                    }
                    className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    <div className="relative overflow-hidden bg-surface-container">
                      <SchoolImage
                        src={item.src}
                        alt={item.alt}
                        fallbackLabel={item.categoryLabel}
                        className={`w-full h-auto object-cover ${
                          item.objectPosition === 'top' ? 'object-top' : 'object-center'
                        } transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.03]`}
                      />
                      <span
                        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-deep-navy-blue/80 text-pure-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-state-change"
                        aria-hidden="true"
                      >
                        <span className="material-symbols-outlined text-[18px]">zoom_in</span>
                      </span>
                    </div>
                    <div className="p-gutter-md flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
                          {item.categoryLabel}
                        </span>
                        <span className="font-label text-label-sm text-on-surface-variant">
                          {item.dateLabel}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-on-surface text-pretty">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-lg bg-surface border border-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-[36px] text-outline" aria-hidden="true">
                photo_camera
              </span>
              <p className="font-title text-title-md text-primary">
                No photographs added to this category yet
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Authentic school photographs will appear here as soon as they are uploaded.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: FEATURED SCHOOL MOMENTS */}
      <section id="featured-moments" className="bg-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              HIGHLIGHTS
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Featured School Moments
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Memorable celebrations, academic exhibitions, and educational journeys from our school calendar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {FEATURED_MOMENTS.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                onClick={() =>
                  setLightboxState({
                    list: FEATURED_MOMENTS,
                    index: idx,
                  })
                }
                className="text-left rounded-xl bg-surface-container border border-outline-variant overflow-hidden shadow-sm flex flex-col h-full transition-shadow duration-state-change hover:shadow-md group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <div className="relative overflow-hidden bg-surface-soft w-full">
                  <SchoolImage
                    src={card.src}
                    alt={card.alt}
                    fallbackLabel={card.title}
                    className="w-full h-72 object-cover object-center transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 left-4 px-gutter-md py-1 rounded-full bg-deep-navy-blue/90 text-golden-yellow font-label text-label-sm uppercase tracking-wider">
                    {card.badge}
                  </span>
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <h3 className="font-title text-title-lg text-primary">{card.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {card.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: CLOSING SECTION */}
      <section id="admission-cta" className="bg-primary text-pure-white py-section border-t border-royal-blue">
        <div className="max-w-5xl mx-auto px-gutter-md md:px-gutter-lg text-center flex flex-col items-center gap-gutter-lg">
          <div className="w-16 h-1 rounded-full bg-accent" aria-hidden="true" />

          <div className="flex flex-col items-center gap-gutter-md max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white text-balance">
              Every Picture Tells a Story
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-soft-light-blue text-pretty">
              Discover the learning, happiness, creativity and memorable moments of our school community.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'admissions', sectionId: 'admission-enquiry-form' })}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-accent text-on-accent font-label text-label-lg tracking-wide shadow-md transition-colors duration-state-change ease-state-change hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-[0.99]"
          >
            <span>ENQUIRE FOR ADMISSIONS</span>
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </section>

      {/* Click-to-Expand Image Lightbox Modal */}
      {lightboxState && currentPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-caption"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
          onTouchStart={(e) => {
            if (e.changedTouches && e.changedTouches.length) {
              touchStartX.current = e.changedTouches[0].screenX;
            }
          }}
          onTouchEnd={(e) => {
            if (!e.changedTouches || !e.changedTouches.length) return;
            const diff = e.changedTouches[0].screenX - touchStartX.current;
            if (Math.abs(diff) > 40) {
              if (diff > 0) showPrev();
              else showNext();
            }
          }}
          className="fixed inset-0 z-50 bg-deep-navy-blue/90 flex items-center justify-center p-gutter-md"
        >
          <div className="relative w-full max-w-4xl rounded-xl bg-surface border border-outline-variant shadow-2xl overflow-hidden flex flex-col">
            {/* Lightbox Top Bar */}
            <div className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md border-b border-outline-variant bg-surface-soft">
              <div className="flex items-center gap-gutter-sm">
                <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                  {currentPhoto.categoryLabel}
                </span>
                <span aria-hidden="true" className="text-outline">
                  |
                </span>
                <span className="font-label text-label-md text-on-surface-variant">
                  {currentPhoto.dateLabel}
                </span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <span className="font-label text-label-md text-on-surface-variant tabular-nums">
                  {lightboxState.index + 1} / {lightboxState.list.length}
                </span>
                <button
                  type="button"
                  aria-label="Close lightbox"
                  onClick={closeLightbox}
                  className="w-9 h-9 rounded-full bg-surface border border-outline-variant text-primary hover:bg-primary hover:text-pure-white flex items-center justify-center transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
            </div>

            {/* Lightbox Image Stage */}
            <div className="relative bg-deep-navy-blue flex items-center justify-center p-gutter-md">
              <button
                type="button"
                aria-label="Previous photo"
                onClick={showPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/90 text-primary hover:bg-accent hover:text-on-accent flex items-center justify-center shadow-md transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  chevron_left
                </span>
              </button>

              <SchoolImage
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                fallbackLabel={currentPhoto.categoryLabel}
                className="max-h-[65vh] w-auto max-w-full object-contain rounded"
              />

              <button
                type="button"
                aria-label="Next photo"
                onClick={showNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/90 text-primary hover:bg-accent hover:text-on-accent flex items-center justify-center shadow-md transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>

            {/* Lightbox Caption */}
            <div className="px-gutter-lg py-gutter-md bg-surface">
              <p id="lightbox-caption" className="font-body text-body-md text-on-surface text-pretty">
                {currentPhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
