import { NavigateOptions, SCHOOL_IMAGES } from '../data/schoolData';
import { SchoolImage } from '../components/SchoolImage';

interface HomePageProps {
  onNavigate: (opts: NavigateOptions) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <main id="home" className="flex-1 flex flex-col">
      {/* Main Hero Section */}
      <section className="relative min-h-[620px] md:min-h-[720px] lg:min-h-[780px] flex items-center bg-primary overflow-hidden">
        <SchoolImage
          src={SCHOOL_IMAGES.heroAssembly}
          alt="Sri Vaishnavi High School campus building and students at morning assembly in Magapet, Mulugu District"
          fallbackLabel="Sri Vaishnavi High School Campus"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-deep-navy-blue/90 via-deep-navy-blue/75 to-deep-navy-blue/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-deep-navy-blue/70 via-transparent to-deep-navy-blue/30"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-section">
          <div className="max-w-3xl flex flex-col items-start gap-gutter-lg">
            {/* Introductory Label */}
            <div className="animate-hero-1 inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-deep-navy-blue/70 border border-golden-yellow/50 shadow-sm">
              <span
                className="material-symbols-outlined text-[16px] text-golden-yellow"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                workspace_premium
              </span>
              <span className="font-label text-label-md text-golden-yellow uppercase tracking-wider">
                ESTABLISHED IN 2016 | 10 YEARS OF EDUCATIONAL EXPERIENCE
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="animate-hero-2 font-display text-display-lg-mobile md:text-display-lg text-pure-white text-balance">
              Building Bright Futures Through Quality Education
            </h1>

            {/* Supporting Text */}
            <p className="animate-hero-3 font-body text-body-md md:text-body-lg text-soft-light-blue max-w-prose text-pretty">
              Welcome to Sri Vaishnavi High School, where knowledge, discipline, values and creativity come together to shape confident and responsible individuals.
            </p>

            {/* Two CTA Buttons */}
            <div className="animate-hero-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md w-full sm:w-auto pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'admissions', sectionId: 'admission-enquiry-form' })}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-accent text-on-accent font-label text-label-lg tracking-wide shadow-md transition-colors duration-state-change ease-state-change hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-[0.99]"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  school
                </span>
                <span>ENQUIRE FOR ADMISSION</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'home', sectionId: 'about-story' })}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-royal-blue text-pure-white border border-pure-white/30 font-label text-label-lg tracking-wide shadow-md transition-colors duration-state-change ease-state-change hover:bg-deep-navy-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-[0.99]"
              >
                <span>EXPLORE OUR SCHOOL</span>
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>

            {/* Trust Indicator */}
            <div className="animate-hero-5 pt-gutter-md border-t border-pure-white/20 w-full max-w-2xl">
              <div className="inline-flex items-center gap-gutter-sm text-pure-white">
                <span
                  className="material-symbols-outlined text-[20px] text-golden-yellow shrink-0"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  verified
                </span>
                <span className="font-label text-label-lg text-pure-white tracking-wide">
                  Nursery to 8th Class | English Medium | Telangana State Board
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: WELCOME TO OUR SCHOOL */}
      <section id="about-story" className="bg-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md">
              <span className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-surface-soft text-secondary font-label text-label-md uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                WELCOME TO SRI VAISHNAVI
              </span>

              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                Where Learning Meets Values and Excellence
              </h2>

              <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
                Sri Vaishnavi High School, established in 2016, is dedicated to providing quality English-medium education in Magapet, Mulugu District, Telangana. With 10 years of educational experience, our school focuses on academic development, discipline, creativity and moral values, helping students grow into confident and responsible individuals.
              </p>

              <div className="w-full rounded-md bg-surface-soft border border-outline-variant p-gutter-md flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-[22px] text-secondary shrink-0 mt-0.5"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  format_quote
                </span>
                <p className="font-title text-title-md text-primary text-pretty">
                  Every child deserves the opportunity to learn, grow and achieve their dreams.
                </p>
              </div>

              <div className="pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'facilities' })}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-secondary text-on-secondary font-label text-label-lg tracking-wide shadow-sm transition-colors duration-state-change ease-state-change hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 active:scale-[0.99]"
                >
                  <span>DISCOVER OUR SCHOOL</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-gutter-md">
                <div className="col-span-2 rounded-lg overflow-hidden border border-outline-variant shadow-md bg-surface-container">
                  <SchoolImage
                    src={SCHOOL_IMAGES.courtyardCelebration}
                    alt="Sri Vaishnavi High School students and teachers gathered in the school courtyard"
                    fallbackLabel="School Courtyard"
                    className="w-full h-64 sm:h-72 object-cover object-top transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.02]"
                  />
                </div>
                <div className="rounded-lg overflow-hidden border border-outline-variant shadow-sm bg-surface-container">
                  <SchoolImage
                    src={SCHOOL_IMAGES.classroomCraft}
                    alt="Students collaborating on creative model-making inside the classroom"
                    fallbackLabel="Classroom Activity"
                    className="w-full h-44 sm:h-48 object-cover object-center transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.02]"
                  />
                </div>
                <div className="rounded-lg overflow-hidden border border-outline-variant shadow-sm bg-surface-container">
                  <SchoolImage
                    src={SCHOOL_IMAGES.bathukammaStaff}
                    alt="Bathukamma cultural celebration at Sri Vaishnavi High School"
                    fallbackLabel="Cultural Celebration"
                    className="w-full h-44 sm:h-48 object-cover object-top transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.02]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: SCHOOL AT A GLANCE */}
      <section id="academics-overview" className="bg-surface-soft py-section border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Our School at a Glance
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
              A decade of dedication towards education and student development.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
            <div className="rounded-md bg-surface border border-outline-variant p-gutter-lg flex flex-col items-center text-center gap-gutter-sm h-full shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-1 hover:shadow-md">
              <div className="w-12 h-12 rounded-full bg-surface-soft text-secondary flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  workspace_premium
                </span>
              </div>
              <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary tabular-nums">
                10+
              </span>
              <p className="font-body text-body-sm text-on-surface-variant font-medium text-pretty">
                Years of Educational Experience
              </p>
            </div>

            <div className="rounded-md bg-surface border border-outline-variant p-gutter-md flex flex-col items-center justify-start text-center gap-gutter-sm h-full shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-1 hover:shadow-md">
              <div className="w-12 h-12 rounded-full bg-surface-soft text-secondary flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  menu_book
                </span>
              </div>
              <span className="font-title text-title-lg text-primary leading-snug pt-1">
                Nursery – 8th
              </span>
              <p className="font-body text-body-sm text-on-surface-variant font-medium text-pretty">
                Classes Offered
              </p>
            </div>

            <div className="rounded-md bg-surface border border-outline-variant p-gutter-lg flex flex-col items-center text-center gap-gutter-sm h-full shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-1 hover:shadow-md">
              <div className="w-12 h-12 rounded-full bg-surface-soft text-secondary flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  groups
                </span>
              </div>
              <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary tabular-nums">
                12+
              </span>
              <p className="font-body text-body-sm text-on-surface-variant font-medium text-pretty">
                Teaching Staff (Approximately)
              </p>
            </div>

            <div className="rounded-md bg-surface border border-outline-variant p-gutter-lg flex flex-col items-center text-center gap-gutter-sm h-full shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-1 hover:shadow-md">
              <div className="w-12 h-12 rounded-full bg-surface-soft text-secondary flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  badge
                </span>
              </div>
              <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary tabular-nums">
                5+
              </span>
              <p className="font-body text-body-sm text-on-surface-variant font-medium text-pretty">
                Non-Teaching Staff (Approximately)
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'transportation' })}
              className="rounded-md bg-surface border border-outline-variant p-gutter-lg flex flex-col items-center text-center gap-gutter-sm h-full shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-1 hover:shadow-md sm:col-span-2 lg:col-span-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <div className="w-12 h-12 rounded-full bg-surface-soft text-secondary flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  directions_bus
                </span>
              </div>
              <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary tabular-nums">
                2
              </span>
              <p className="font-body text-body-sm text-on-surface-variant font-medium text-pretty">
                School-Owned Buses
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR COMMITMENT TO EDUCATION */}
      <section className="bg-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Our Commitment to Education
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            <div className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md h-full transition-colors duration-state-change ease-state-change hover:bg-surface-soft">
              <div className="w-12 h-12 rounded-md bg-primary text-pure-white flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  school
                </span>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-title text-title-lg text-primary">Quality Education</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Encouraging students to develop knowledge, understanding and strong academic foundations.
                </p>
              </div>
            </div>

            <div className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md h-full transition-colors duration-state-change ease-state-change hover:bg-surface-soft">
              <div className="w-12 h-12 rounded-md bg-secondary text-pure-white flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  verified_user
                </span>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-title text-title-lg text-primary">Discipline and Values</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Promoting respect, responsibility, discipline and positive behaviour.
                </p>
              </div>
            </div>

            <div className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md h-full transition-colors duration-state-change ease-state-change hover:bg-surface-soft">
              <div className="w-12 h-12 rounded-md bg-accent text-on-accent flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  lightbulb
                </span>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-title text-title-lg text-primary">Creativity and Curiosity</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Encouraging students to explore ideas, ask questions and discover their interests.
                </p>
              </div>
            </div>

            <div className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md h-full transition-colors duration-state-change ease-state-change hover:bg-surface-soft">
              <div className="w-12 h-12 rounded-md bg-primary text-pure-white flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  diversity_3
                </span>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-title text-title-lg text-primary">Holistic Development</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Supporting students in developing confidence, communication and essential life skills.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR EDUCATIONAL JOURNEY */}
      <section id="about-milestone" className="bg-surface-container border-t border-outline-variant py-section">
        <div className="max-w-5xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Our Educational Journey
            </h2>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-6 left-12 right-12 h-0.5 bg-outline-variant"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch relative">
              <div className="flex flex-col gap-gutter-md h-full group">
                <div className="flex items-center gap-gutter-sm">
                  <span className="relative z-10 inline-flex items-center gap-gutter-xs px-gutter-lg py-2 rounded-full bg-primary text-pure-white font-title text-title-md tabular-nums shadow-sm transition-transform duration-state-change ease-state-change group-hover:scale-[1.03]">
                    <span
                      className="material-symbols-outlined text-[18px] text-golden-yellow"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      flag
                    </span>
                    2016
                  </span>
                </div>
                <div className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm flex-1 shadow-sm transition-shadow duration-state-change ease-state-change group-hover:shadow-md">
                  <h3 className="font-title text-title-lg text-primary">2016 – The Beginning</h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    Sri Vaishnavi High School was established in Magapet, Telangana.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-md h-full group">
                <div className="flex items-center gap-gutter-sm">
                  <span className="relative z-10 inline-flex items-center gap-gutter-xs px-gutter-lg py-2 rounded-full bg-accent text-on-accent font-title text-title-md tabular-nums shadow-sm transition-transform duration-state-change ease-state-change group-hover:scale-[1.03]">
                    <span
                      className="material-symbols-outlined text-[18px] text-primary"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      workspace_premium
                    </span>
                    2026
                  </span>
                </div>
                <div className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm flex-1 shadow-sm transition-shadow duration-state-change ease-state-change group-hover:shadow-md">
                  <h3 className="font-title text-title-lg text-primary">
                    2026 – A Decade of Experience
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    Celebrating 10 years of educational experience and commitment to student development.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CALL TO ACTION */}
      <section id="enquire" className="bg-primary text-pure-white py-section border-t border-royal-blue">
        <div className="max-w-5xl mx-auto px-gutter-md md:px-gutter-lg text-center flex flex-col items-center gap-gutter-lg">
          <div className="flex flex-col items-center gap-gutter-md max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white text-balance">
              Let&apos;s Build a Brighter Future Together
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-soft-light-blue text-pretty">
              Discover an educational environment where children can learn, grow and develop with confidence.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'admissions' })}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-accent text-on-accent font-label text-label-lg tracking-wide shadow-md transition-colors duration-state-change ease-state-change hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-[0.99]"
          >
            <span>EXPLORE ADMISSIONS</span>
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </section>

      {/* WHY CHOOSE US?: SIX REASONS */}
      <section id="why-choose-us" className="bg-surface-soft py-section border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-gutter-md">
            <span className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-surface border border-outline-variant text-secondary font-label text-label-md uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
              WHY SRI VAISHNAVI?
            </span>

            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              More Than Education, A Foundation for Life
            </h2>

            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
              At Sri Vaishnavi High School, we believe education is not just about textbooks and examinations. It is about developing knowledge, confidence, discipline, creativity and values that help children succeed in life.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {[
              {
                icon: 'school',
                bg: 'bg-primary text-pure-white',
                title: 'Quality Education',
                body: 'Providing an English-medium learning environment focused on building strong academic foundations.',
              },
              {
                icon: 'groups',
                bg: 'bg-secondary text-pure-white',
                title: 'Individual Attention',
                body: 'Encouraging a supportive learning atmosphere where students can develop their abilities and confidence.',
              },
              {
                icon: 'verified_user',
                bg: 'bg-accent text-on-accent',
                title: 'Discipline and Values',
                body: 'Encouraging respect, responsibility, good habits and positive behaviour among students.',
              },
              {
                icon: 'menu_book',
                bg: 'bg-secondary text-pure-white',
                title: 'Experienced Teaching Team',
                body: 'A teaching team dedicated to guiding students in their academic and personal development.',
              },
              {
                icon: 'lightbulb',
                bg: 'bg-accent text-on-accent',
                title: 'Creativity and Learning',
                body: 'Encouraging curiosity, participation, creative thinking and learning beyond textbooks.',
              },
              {
                icon: 'trending_up',
                bg: 'bg-primary text-pure-white',
                title: 'Student Development',
                body: 'Supporting students in developing communication, confidence, responsibility and essential life skills.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md h-full shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-1 hover:shadow-md"
              >
                <div className={`w-12 h-12 rounded-md ${item.bg} flex items-center justify-center shrink-0`}>
                  <span
                    className="material-symbols-outlined text-[24px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-sm">
                  <h3 className="font-title text-title-lg text-primary">{item.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR LEARNING ENVIRONMENT */}
      <section className="bg-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-gutter-md">
                <div className="col-span-2 rounded-lg overflow-hidden border border-outline-variant shadow-md bg-surface-container">
                  <SchoolImage
                    src={SCHOOL_IMAGES.decoratedClassroom}
                    alt="Young students celebrating and learning together inside a decorated classroom at Sri Vaishnavi High School"
                    fallbackLabel="Classroom Learning"
                    className="w-full h-64 sm:h-72 object-cover object-top transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.02]"
                  />
                </div>
                <div className="rounded-lg overflow-hidden border border-outline-variant shadow-sm bg-surface-container">
                  <SchoolImage
                    src={SCHOOL_IMAGES.classroomCraft}
                    alt="Students building hands-on classroom craft projects"
                    fallbackLabel="Craft Projects"
                    className="w-full h-44 sm:h-48 object-cover object-center transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.02]"
                  />
                </div>
                <div className="rounded-lg overflow-hidden border border-outline-variant shadow-sm bg-surface-container">
                  <SchoolImage
                    src={SCHOOL_IMAGES.excursionGroup}
                    alt="Sri Vaishnavi High School students together during an educational excursion"
                    fallbackLabel="Educational Excursion"
                    className="w-full h-44 sm:h-48 object-cover object-top transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.02]"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md">
              <span className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-surface-soft text-secondary font-label text-label-md uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                OUR LEARNING ENVIRONMENT
              </span>

              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                An Environment Where Every Child Can Grow
              </h2>

              <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
                We aim to create a welcoming and supportive school environment that encourages students to learn, explore their interests, participate in activities and build meaningful friendships.
              </p>

              <ul className="w-full flex flex-col gap-gutter-sm pt-gutter-xs">
                {[
                  'Positive learning atmosphere.',
                  'Academic and personal development.',
                  'Encouragement and guidance.',
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-gutter-sm rounded-md bg-surface-soft border border-outline-variant px-gutter-md py-3"
                  >
                    <span
                      className="material-symbols-outlined text-[20px] text-secondary shrink-0"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span className="font-title text-title-md text-primary">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION BEYOND CLASSROOMS */}
      <section id="gallery" className="bg-surface-container border-t border-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Education Beyond Classrooms
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {[
              {
                src: SCHOOL_IMAGES.culturalActivities,
                alt: 'Cultural Activities at Sri Vaishnavi High School',
                title: 'Cultural Activities',
                dot: 'bg-accent',
                pos: 'object-top',
              },
              {
                src: SCHOOL_IMAGES.sportsPhysical,
                alt: 'Sports and Physical Activities in the school courtyard',
                title: 'Sports and Physical Activities',
                dot: 'bg-secondary',
                pos: 'object-center',
              },
              {
                src: SCHOOL_IMAGES.celebrationsSpecial,
                alt: 'Celebrations and Special Events at Sri Vaishnavi High School',
                title: 'Celebrations and Special Events',
                dot: 'bg-accent',
                pos: 'object-top',
              },
              {
                src: SCHOOL_IMAGES.saplingPlantation,
                alt: 'Student Participation in campus sapling plantation',
                title: 'Student Participation',
                dot: 'bg-secondary',
                pos: 'object-center',
              },
            ].map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={() => onNavigate({ page: 'gallery' })}
                className="text-left rounded-lg bg-surface border border-outline-variant overflow-hidden shadow-sm flex flex-col h-full group transition-transform duration-state-change ease-state-change hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <div className="overflow-hidden bg-surface-soft w-full">
                  <SchoolImage
                    src={card.src}
                    alt={card.alt}
                    fallbackLabel={card.title}
                    className={`w-full h-52 object-cover ${card.pos} transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.03]`}
                  />
                </div>
                <div className="p-gutter-md flex items-center gap-gutter-sm flex-1">
                  <span className={`w-2.5 h-2.5 rounded-full ${card.dot} shrink-0`} aria-hidden="true" />
                  <h3 className="font-title text-title-md text-primary">{card.title}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING BANNER */}
      <section className="bg-primary text-pure-white py-section border-t border-royal-blue">
        <div className="max-w-5xl mx-auto px-gutter-md md:px-gutter-lg text-center flex flex-col items-center gap-gutter-lg">
          <div className="w-16 h-1 rounded-full bg-accent" aria-hidden="true" />

          <div className="flex flex-col items-center gap-gutter-md max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white text-balance">
              Every Child Has the Potential to Shine.
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-soft-light-blue text-pretty">
              At Sri Vaishnavi High School, we believe in encouraging every student to learn, discover and move towards a brighter future.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'team' })}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-accent text-on-accent font-label text-label-lg tracking-wide shadow-md transition-colors duration-state-change ease-state-change hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-[0.99]"
          >
            <span>GET TO KNOW US</span>
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </section>

      {/* MANAGEMENT & LEADERSHIP */}
      <section id="our-team" className="bg-surface py-section border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-gutter-md">
            <span className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-surface-soft text-secondary font-label text-label-md uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
              OUR LEADERSHIP
            </span>

            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Guided by Vision, Driven by Education
            </h2>

            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Behind every successful educational institution is a commitment to learning, leadership and dedication. At Sri Vaishnavi High School, our management strives to create a positive educational environment that encourages students to grow and succeed.
            </p>
          </div>

          {/* SECTION 2: CHAIRMAN & CORRESPONDENT */}
          <div className="rounded-xl bg-surface-soft border border-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-5">
                <div className="relative rounded-lg overflow-hidden border-2 border-pure-white shadow-md bg-surface">
                  <SchoolImage
                    src={SCHOOL_IMAGES.chairmanHome}
                    alt="R. Rajeshwar Rao, Chairman and Correspondent of Sri Vaishnavi High School"
                    fallbackLabel="R. Rajeshwar Rao"
                    className="w-full h-80 sm:h-96 object-cover object-top transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.02]"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col items-start gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                    Chairman and Correspondent
                  </span>
                  <h3 className="font-headline text-headline-md text-primary">R. Rajeshwar Rao</h3>
                </div>

                <h4 className="font-title text-title-lg text-primary">
                  A Commitment to Quality Education
                </h4>

                <div className="w-full rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-on-surface-variant uppercase tracking-wider">
                    Management Note
                  </span>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    Welcome to Sri Vaishnavi High School. We believe that education is the foundation of a successful future. Our aim is to provide students with an encouraging environment where they can develop knowledge, discipline, confidence and good values.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 3: SCHOOL MANAGEMENT */}
          <div className="rounded-xl bg-surface-container border border-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-7 flex flex-col items-start gap-gutter-md order-2 lg:order-1">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-secondary uppercase tracking-wider">
                    School Management
                  </span>
                  <h3 className="font-headline text-headline-md text-primary">R. Rajasree</h3>
                </div>

                <div className="w-full rounded-lg bg-surface border border-outline-variant p-gutter-lg">
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    Dedicated to supporting everyday school life, student well-being, and a warm, welcoming campus where teachers and parents work together to guide every child.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 order-1 lg:order-2">
                <div className="rounded-lg overflow-hidden border-2 border-pure-white shadow-md bg-surface">
                  <SchoolImage
                    src={SCHOOL_IMAGES.rajasree}
                    alt="R. Rajasree, School Management at Sri Vaishnavi High School"
                    fallbackLabel="R. Rajasree"
                    className="w-full h-72 sm:h-80 object-cover object-top transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.02]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR SHARED COMMITMENT */}
      <section className="bg-surface-soft py-section border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Our Shared Commitment
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {[
              {
                icon: 'school',
                bg: 'bg-primary text-pure-white',
                title: 'Commitment to Education.',
              },
              {
                icon: 'groups',
                bg: 'bg-secondary text-pure-white',
                title: 'Student-Centred Development.',
              },
              {
                icon: 'verified_user',
                bg: 'bg-accent text-on-accent',
                title: 'Discipline and Values.',
              },
              {
                icon: 'wb_sunny',
                bg: 'bg-primary text-pure-white',
                title: 'A Positive Learning Environment.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col items-center text-center gap-gutter-md h-full shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-1 hover:shadow-md"
              >
                <div className={`w-12 h-12 rounded-full ${item.bg} flex items-center justify-center shrink-0`}>
                  <span
                    className="material-symbols-outlined text-[24px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                </div>
                <h3 className="font-title text-title-md text-primary">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CLOSING MESSAGE */}
      <section className="relative bg-primary text-pure-white py-section overflow-hidden border-t border-royal-blue">
        <SchoolImage
          src={SCHOOL_IMAGES.heroAssembly}
          alt="Sri Vaishnavi High School campus and students"
          fallbackLabel="Sri Vaishnavi High School"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-deep-navy-blue/85" />

        <div className="relative z-10 max-w-4xl mx-auto px-gutter-md md:px-gutter-lg text-center flex flex-col items-center gap-gutter-md py-gutter-lg">
          <div className="w-16 h-1 rounded-full bg-accent" aria-hidden="true" />
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white text-balance">
            Together, Building a Brighter Tomorrow
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-soft-light-blue max-w-prose text-pretty">
            With dedication, guidance and a shared commitment to education, Sri Vaishnavi High School continues its journey of nurturing young minds.
          </p>
        </div>
      </section>
    </main>
  );
}
