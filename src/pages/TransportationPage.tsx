import { NavigateOptions, SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';
import { SchoolImage } from '../components/SchoolImage';

interface TransportationPageProps {
  onNavigate: (opts: NavigateOptions) => void;
}

export function TransportationPage({ onNavigate }: TransportationPageProps) {
  return (
    <main id="transportation-top" className="flex-1 flex flex-col">
      {/* PAGE HERO */}
      <section className="relative min-h-[400px] md:min-h-[460px] flex items-center bg-primary overflow-hidden">
        <SchoolImage
          src={SCHOOL_IMAGES.nationalDayBus}
          alt="Sri Vaishnavi High School campus and school-owned bus transport"
          fallbackLabel="School Transportation"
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
                directions_bus
              </span>
              SCHOOL TRANSPORTATION
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-pure-white text-balance">
              Safe &amp; Reliable Student Commute
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-soft-light-blue max-w-prose text-pretty">
              Dedicated school-owned bus transport serving Magapet and surrounding villages across Mulugu District.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 1: FLEET & SAFETY OVERVIEW */}
      <section className="bg-surface-soft py-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-outline-variant shadow-md bg-surface">
                <SchoolImage
                  src={SCHOOL_IMAGES.nationalDayBus}
                  alt="Sri Vaishnavi High School bus parked on campus grounds"
                  fallbackLabel="School Bus Fleet"
                  className="w-full h-80 sm:h-96 object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md">
              <span className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-surface text-secondary border border-outline-variant font-label text-label-md uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                OWNED FLEET
              </span>

              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                2 School-Owned Buses for Convenient Daily Travel
              </h2>

              <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
                Sri Vaishnavi High School operates 2 school-owned buses to ensure students from Magapet, Mangapeta, and nearby rural communities commute safely and arrive on time for morning assembly.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md w-full pt-gutter-xs">
                <div className="rounded-lg bg-surface border border-outline-variant p-gutter-md flex items-center gap-gutter-sm">
                  <div className="w-10 h-10 rounded-md bg-primary text-pure-white flex items-center justify-center shrink-0">
                    <span
                      className="material-symbols-outlined text-[20px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      directions_bus
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-primary tabular-nums">2 Buses</span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      School-owned vehicles
                    </span>
                  </div>
                </div>

                <div className="rounded-lg bg-surface border border-outline-variant p-gutter-md flex items-center gap-gutter-sm">
                  <div className="w-10 h-10 rounded-md bg-secondary text-pure-white flex items-center justify-center shrink-0">
                    <span
                      className="material-symbols-outlined text-[20px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      schedule
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-primary tabular-nums">
                      {SCHOOL_INFO.timings}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {SCHOOL_INFO.workingDays}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: SAFETY & CARE HIGHLIGHTS */}
      <section className="bg-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              STUDENT CARE
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Focused on Safety and Punctuality
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {[
              {
                icon: 'verified_user',
                bg: 'bg-primary text-pure-white',
                title: 'Experienced Drivers & Attendants',
                body: 'Operated by familiar, reliable school staff dedicated to attentive student boarding and drop-off.',
              },
              {
                icon: 'route',
                bg: 'bg-secondary text-pure-white',
                title: 'Nearby Village Coverage',
                body: 'Planned routes connecting surrounding villages in Mangapeta Mandal directly to our school campus.',
              },
              {
                icon: 'support_agent',
                bg: 'bg-accent text-on-accent',
                title: 'Direct Parent Coordination',
                body: 'Parents can confirm pickup points, timings, and route availability directly with the school office.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md h-full shadow-sm"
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
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-primary">{item.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: TRANSPORT ENQUIRY CTA */}
      <section className="bg-primary text-pure-white py-section border-t border-royal-blue">
        <div className="max-w-5xl mx-auto px-gutter-md md:px-gutter-lg text-center flex flex-col items-center gap-gutter-lg">
          <div className="w-16 h-1 rounded-full bg-accent" aria-hidden="true" />

          <div className="flex flex-col items-center gap-gutter-md max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white text-balance">
              Enquire About Bus Routes &amp; Availability
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-soft-light-blue text-pretty">
              Contact our school office or submit an admission enquiry to confirm transport stops for your village.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-gutter-md">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'admissions', sectionId: 'admission-enquiry-form' })}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-accent text-on-accent font-label text-label-lg tracking-wide shadow-md transition-colors duration-state-change ease-state-change hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white"
            >
              <span>ENQUIRE NOW</span>
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded border border-soft-light-blue/40 bg-deep-navy-blue/50 text-pure-white font-label text-label-lg tracking-wide hover:bg-royal-blue/60 transition-colors duration-state-change"
            >
              <span>CONTACT OFFICE</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
