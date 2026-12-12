import { NavigateOptions, PageId, SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';
import { SchoolImage } from './SchoolImage';

interface FooterProps {
  currentPage: PageId;
  onNavigate: (opts: NavigateOptions) => void;
}

export function Footer({ currentPage, onNavigate }: FooterProps) {
  const linkClass = (page: PageId) =>
    `font-label text-label-md transition-colors duration-state-change ${
      currentPage === page
        ? 'text-golden-yellow'
        : 'text-soft-light-blue hover:text-golden-yellow'
    }`;

  return (
    <footer className="bg-deep-navy-blue text-soft-light-blue border-t border-royal-blue">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          <div className="md:col-span-6 flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <SchoolImage
                src={SCHOOL_IMAGES.logo}
                alt="Sri Vaishnavi High School Logo"
                fallbackLabel="SVHS"
                className="w-11 h-11 object-contain rounded bg-pure-white shrink-0"
              />
              <div className="flex flex-col">
                <span className="font-title text-title-md text-pure-white">{SCHOOL_INFO.name}</span>
                <span className="font-body text-body-sm text-soft-light-blue">
                  {SCHOOL_INFO.streetAddress}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href={SCHOOL_INFO.mobileHref}
                className="font-body text-body-sm text-soft-light-blue hover:text-golden-yellow transition-colors duration-state-change tabular-nums"
              >
                Mobile: {SCHOOL_INFO.mobile}
              </a>
              <span aria-hidden="true" className="text-royal-blue">
                |
              </span>
              <a
                href={SCHOOL_INFO.emailHref}
                className="font-body text-body-sm text-soft-light-blue hover:text-golden-yellow transition-colors duration-state-change"
              >
                Email: {SCHOOL_INFO.email}
              </a>
            </div>
          </div>

          <div className="md:col-span-6 flex flex-wrap gap-gutter-md md:justify-end">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className={linkClass('home')}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home', sectionId: 'about-story' })}
              className="font-label text-label-md text-soft-light-blue hover:text-golden-yellow transition-colors duration-state-change"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'facilities' })}
              className={linkClass('facilities')}
            >
              Facilities
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'team' })}
              className={linkClass('team')}
            >
              Our Team
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'transportation' })}
              className={linkClass('transportation')}
            >
              Transportation
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'gallery' })}
              className={linkClass('gallery')}
            >
              Gallery
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'admissions' })}
              className={linkClass('admissions')}
            >
              Admissions
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className={linkClass('contact')}
            >
              Contact Us
            </button>
          </div>
        </div>

        <div className="mt-gutter-lg pt-gutter-md border-t border-royal-blue/60 text-center md:text-left">
          <p className="font-body text-body-sm text-soft-light-blue">
            {SCHOOL_INFO.fullAddress}
          </p>
        </div>
      </div>
    </footer>
  );
}
