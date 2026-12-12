import { NavigateOptions, SCHOOL_IMAGES } from '../data/schoolData';
import { SchoolImage } from '../components/SchoolImage';

interface TeamPageProps {
  onNavigate: (opts: NavigateOptions) => void;
}

export function TeamPage({ onNavigate }: TeamPageProps) {
  return (
    <main id="team-top" className="flex-1 flex flex-col">
      {/* PAGE HERO */}
      <section className="relative min-h-[420px] md:min-h-[480px] flex items-center bg-primary overflow-hidden">
        <SchoolImage
          src={SCHOOL_IMAGES.bathukammaStaff}
          alt="Sri Vaishnavi High School staff members gathered together on campus"
          fallbackLabel="Sri Vaishnavi High School Team"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-deep-navy-blue/95 via-deep-navy-blue/85 to-deep-navy-blue/55"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-section">
          <div className="max-w-3xl flex flex-col items-start gap-gutter-md">
            <span className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-deep-navy-blue/80 border border-golden-yellow/50 text-golden-yellow font-label text-label-md uppercase tracking-wider">
              <span
                className="material-symbols-outlined text-[16px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                groups
              </span>
              OUR TEAM
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-pure-white text-balance">
              Meet the People Behind Our School
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-soft-light-blue max-w-prose text-pretty">
              Dedicated leadership and teaching professionals working together to support every student&apos;s growth.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: SCHOOL MANAGEMENT & LEADERSHIP */}
      <section id="school-management" className="bg-surface-soft py-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              School Management &amp; Leadership
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Guiding Sri Vaishnavi High School with vision, values, and dedication to quality education since 2016.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch max-w-6xl mx-auto w-full">
            {/* Profile 1: R. Rajeshwar Rao */}
            <article className="lg:col-span-7 rounded-xl bg-surface border border-outline-variant overflow-hidden shadow-md flex flex-col h-full">
              <div className="relative bg-surface-container">
                <SchoolImage
                  src={SCHOOL_IMAGES.chairmanTeam}
                  alt="R. Rajeshwar Rao, Chairman and Correspondent of Sri Vaishnavi High School"
                  fallbackLabel="R. Rajeshwar Rao"
                  className="w-full h-80 sm:h-96 object-cover object-top"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="inline-flex self-start px-gutter-md py-1 rounded-full bg-surface-soft text-secondary font-label text-label-md uppercase tracking-wider">
                    Chairman and Correspondent
                  </span>
                  <h3 className="font-headline text-headline-md text-primary">R. Rajeshwar Rao</h3>
                </div>

                <div className="rounded-lg bg-surface-soft border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs flex-1">
                  <h4 className="font-title text-title-md text-primary">
                    A Commitment to Quality Education
                  </h4>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    Welcome to Sri Vaishnavi High School. We believe that education is the foundation of a successful future. Our aim is to provide students with an encouraging environment where they can develop knowledge, discipline, confidence and good values.
                  </p>
                </div>
              </div>
            </article>

            {/* Profile 2: R. Rajasree */}
            <article className="lg:col-span-5 rounded-xl bg-surface border border-outline-variant overflow-hidden shadow-md flex flex-col h-full">
              <div className="relative bg-surface-container">
                <SchoolImage
                  src={SCHOOL_IMAGES.rajasree}
                  alt="R. Rajasree, School Management at Sri Vaishnavi High School"
                  fallbackLabel="R. Rajasree"
                  className="w-full h-80 sm:h-96 object-cover object-top"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="inline-flex self-start px-gutter-md py-1 rounded-full bg-surface-soft text-secondary font-label text-label-md uppercase tracking-wider">
                    School Management
                  </span>
                  <h3 className="font-headline text-headline-md text-primary">R. Rajasree</h3>
                </div>
                <p className="font-body text-body-md text-on-surface-variant text-pretty flex-1">
                  Supporting daily school operations, student well-being, and close coordination with teachers and parents.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 2: OUR TEACHING STAFF */}
      <section id="teaching-staff" className="bg-surface py-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-outline-variant shadow-md bg-surface-container">
                <SchoolImage
                  src={SCHOOL_IMAGES.bathukammaStaff}
                  alt="Teaching staff group photograph at Sri Vaishnavi High School"
                  fallbackLabel="Teaching Faculty"
                  className="w-full h-80 sm:h-96 object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md">
              <span className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-surface-soft text-secondary font-label text-label-md uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                TEACHING FACULTY
              </span>

              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                Our Dedicated Teaching Team
              </h2>

              <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded-lg bg-surface-soft border border-outline-variant">
                <span
                  className="material-symbols-outlined text-[20px] text-secondary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  school
                </span>
                <span className="font-title text-title-md text-primary tabular-nums">
                  Approximately 12 Teaching Staff Members
                </span>
              </div>

              <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
                Our teachers guide students from Nursery through 8th Class in English-medium instruction under the Telangana State Board, combining clear classroom teaching with personal attention.
              </p>

              <p className="font-body text-body-sm text-on-surface-variant max-w-prose text-pretty">
                Faculty members mentor students across Pre-Primary, Primary, and Middle School levels to build strong conceptual understanding and confident communication.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: NON-TEACHING STAFF */}
      <section id="non-teaching-staff" className="bg-surface-soft py-section border-b border-outline-variant">
        <div className="max-w-5xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              CAMPUS SUPPORT
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Our Supporting Team
            </h2>
          </div>

          <div className="rounded-xl bg-surface border border-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col md:flex-row items-center gap-gutter-lg">
            <div className="w-16 h-16 rounded-full bg-primary text-pure-white flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-[32px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                support_agent
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs text-center md:text-left">
              <h3 className="font-title text-title-lg text-primary tabular-nums">
                5+ Non-Teaching Staff Members
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Our supporting team helps maintain a clean, orderly campus and assists with daily school operations, safe transportation, and student care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR COMMITMENT */}
      <section id="our-commitment" className="bg-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              SHARED VALUES
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Our Commitment
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {[
              {
                icon: 'menu_book',
                bg: 'bg-primary text-pure-white',
                title: 'Dedication to Teaching.',
                body: "Consistent classroom preparation and clear instruction tailored to each student's learning stage.",
              },
              {
                icon: 'person_raised_hand',
                bg: 'bg-secondary text-pure-white',
                title: 'Student Guidance.',
                body: 'Encouraging children to ask questions, build confidence, and develop good study habits.',
              },
              {
                icon: 'wb_sunny',
                bg: 'bg-accent text-on-accent',
                title: 'Positive Learning Environment.',
                body: 'Fostering a respectful, welcoming school atmosphere where every child feels supported.',
              },
              {
                icon: 'handshake',
                bg: 'bg-primary text-pure-white',
                title: 'Teamwork and Responsibility.',
                body: 'Working closely with families and colleagues to support academic and personal growth.',
              },
            ].map((card) => (
              <article
                key={card.title}
                className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md h-full shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-1 hover:shadow-md"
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
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-primary">{card.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {card.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CLOSING BANNER */}
      <section className="bg-primary text-pure-white py-section border-t border-royal-blue">
        <div className="max-w-5xl mx-auto px-gutter-md md:px-gutter-lg text-center flex flex-col items-center gap-gutter-lg">
          <div className="w-16 h-1 rounded-full bg-accent" aria-hidden="true" />

          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white text-balance">
            Together, Shaping Young Minds
          </h2>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-accent text-on-accent font-label text-label-lg tracking-wide shadow-md transition-colors duration-state-change ease-state-change hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-[0.99]"
          >
            <span>EXPLORE OUR SCHOOL</span>
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </section>
    </main>
  );
}
