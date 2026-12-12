import { NavigateOptions, SCHOOL_IMAGES } from '../data/schoolData';
import { SchoolImage } from '../components/SchoolImage';

interface FacilitiesPageProps {
  onNavigate: (opts: NavigateOptions) => void;
}

export function FacilitiesPage({ onNavigate }: FacilitiesPageProps) {
  return (
    <main id="facilities-top" className="flex-1 flex flex-col">
      {/* PAGE HERO */}
      <section className="relative min-h-[420px] md:min-h-[480px] flex items-center bg-primary overflow-hidden">
        <SchoolImage
          src={SCHOOL_IMAGES.campusBuilding}
          alt="Sri Vaishnavi High School campus building and open playground in Magapet, Mulugu District"
          fallbackLabel="Sri Vaishnavi High School Campus"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-deep-navy-blue/90 via-deep-navy-blue/80 to-deep-navy-blue/50"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-section">
          <div className="max-w-3xl flex flex-col items-start gap-gutter-md">
            <span className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-deep-navy-blue/70 border border-golden-yellow/50 text-golden-yellow font-label text-label-md uppercase tracking-wider">
              <span
                className="material-symbols-outlined text-[16px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                apartment
              </span>
              OUR CAMPUS &amp; FACILITIES
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-pure-white text-balance">
              A Better Environment for Better Learning
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-soft-light-blue max-w-prose text-pretty">
              Creating a welcoming and supportive environment where students can learn, explore and grow.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 1: OUR SCHOOL INFRASTRUCTURE */}
      <section className="bg-surface-soft py-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Our School Infrastructure
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Campus spaces and student-friendly surroundings designed to support daily learning and growth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {[
              {
                src: SCHOOL_IMAGES.campusBuilding,
                alt: 'Sri Vaishnavi High School Campus Building',
                title: 'School Campus',
                desc: 'A two-story school campus with an open courtyard and palm-lined grounds in Magapet, Mulugu District.',
              },
              {
                src: SCHOOL_IMAGES.spaciousClassroom,
                alt: 'Spacious Classrooms at Sri Vaishnavi High School',
                title: 'Spacious Classrooms',
                desc: 'Well-lit, ventilated classrooms arranged for focused daily learning and active student participation.',
              },
              {
                src: SCHOOL_IMAGES.heroAssembly,
                alt: 'Playground and Outdoor Assembly Courtyard',
                title: 'Playground and Sports',
                desc: 'Open courtyard grounds with swings, slides, seesaws, and space for morning assembly and outdoor play.',
              },
              {
                src: SCHOOL_IMAGES.classroomCraft,
                alt: 'Clean and Hygienic Classroom Environment',
                title: 'Clean and Hygienic Environment',
                desc: 'Neat, well-maintained classrooms and campus spaces supporting healthy daily habits.',
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-lg bg-surface border border-outline-variant overflow-hidden shadow-sm flex flex-col h-full group transition-transform duration-state-change ease-state-change hover:-translate-y-1 hover:shadow-md"
              >
                <div className="overflow-hidden bg-surface-container">
                  <SchoolImage
                    src={item.src}
                    alt={item.alt}
                    fallbackLabel={item.title}
                    className="w-full h-48 object-cover object-center transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <h3 className="font-title text-title-lg text-primary">{item.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {item.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: LEARNING ENVIRONMENT */}
      <section className="bg-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-outline-variant shadow-md bg-surface-container">
                <SchoolImage
                  src={SCHOOL_IMAGES.sunlitClassroom}
                  alt="Students engaged in classroom study at Sri Vaishnavi High School"
                  fallbackLabel="Classroom Study"
                  className="w-full h-80 sm:h-96 object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md">
              <span className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-surface-soft text-secondary font-label text-label-md uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                LEARNING ENVIRONMENT
              </span>

              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                Focused Classrooms Built for Active Participation
              </h2>

              <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
                A positive classroom environment plays a vital role in helping children feel comfortable, attentive, and eager to learn. At Sri Vaishnavi High School, classrooms are organized to encourage daily participation, clear understanding of concepts, and steady academic development under attentive teacher guidance.
              </p>

              <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
                From Nursery through 8th Class, students are supported in asking questions, collaborating on classroom activities, and building strong study habits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: STUDENT WELL-BEING */}
      <section className="bg-surface-soft py-section border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Student Well-Being
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {[
              {
                icon: 'cleaning_services',
                bg: 'bg-primary text-pure-white',
                title: 'Clean and Comfortable Environment.',
                body: 'Maintaining orderly classrooms and open campus spaces so students can focus comfortably throughout the school day.',
              },
              {
                icon: 'trending_up',
                bg: 'bg-secondary text-pure-white',
                title: 'Student Development.',
                body: 'Balancing classroom academics with assembly, outdoor play, and creative participation to build confidence.',
              },
              {
                icon: 'favorite',
                bg: 'bg-accent text-on-accent',
                title: 'Supportive Learning Atmosphere.',
                body: 'Fostering encouragement, mutual respect, and positive guidance from teachers across every grade.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md h-full shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-1 hover:shadow-md"
              >
                <div className={`w-12 h-12 rounded-md ${card.bg} flex items-center justify-center shrink-0`}>
                  <span
                    className="material-symbols-outlined text-[24px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    {card.icon}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-sm">
                  <h3 className="font-title text-title-lg text-primary">{card.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {card.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: SCHOOL CAMPUS GALLERY */}
      <section id="campus-gallery" className="bg-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                CAMPUS LIFE
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                School Campus Gallery
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'gallery' })}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-secondary text-on-secondary font-label text-label-lg tracking-wide shadow-sm transition-colors duration-state-change ease-state-change hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 shrink-0"
            >
              <span>VIEW PHOTO GALLERY</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                photo_library
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            {[
              {
                src: SCHOOL_IMAGES.campusBuilding,
                alt: 'School Campus and Playground',
                pos: 'object-center',
              },
              {
                src: SCHOOL_IMAGES.classroomSession,
                alt: 'Classroom Learning Session',
                pos: 'object-center',
              },
              {
                src: SCHOOL_IMAGES.flowersGreeting,
                alt: 'Students greeting leadership with flowers',
                pos: 'object-top',
              },
              {
                src: SCHOOL_IMAGES.courtyardCelebrationAlt,
                alt: 'School Courtyard Celebration',
                pos: 'object-top',
              },
            ].map((img) => (
              <button
                key={img.alt}
                type="button"
                onClick={() => onNavigate({ page: 'gallery' })}
                className="rounded-lg overflow-hidden border border-outline-variant shadow-sm bg-surface-container group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <SchoolImage
                  src={img.src}
                  alt={img.alt}
                  fallbackLabel={img.alt}
                  className={`w-full h-56 object-cover ${img.pos} transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.03]`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: ADMISSION CTA */}
      <section id="admission-cta" className="bg-primary text-pure-white py-section border-t border-royal-blue">
        <div className="max-w-5xl mx-auto px-gutter-md md:px-gutter-lg text-center flex flex-col items-center gap-gutter-lg">
          <div className="w-16 h-1 rounded-full bg-accent" aria-hidden="true" />

          <div className="flex flex-col items-center gap-gutter-md max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white text-balance">
              Discover Our Learning Environment
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-soft-light-blue text-pretty">
              Visit Sri Vaishnavi High School and learn more about our educational environment.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'admissions', sectionId: 'admission-enquiry-form' })}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-accent text-on-accent font-label text-label-lg tracking-wide shadow-md transition-colors duration-state-change ease-state-change hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-[0.99]"
          >
            <span>ENQUIRE NOW</span>
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </section>
    </main>
  );
}
