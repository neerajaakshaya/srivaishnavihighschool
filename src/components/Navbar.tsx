import { useEffect, useRef, useState } from 'react';
import { NavigateOptions, PageId, SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';
import { SchoolImage } from './SchoolImage';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (opts: NavigateOptions) => void;
}

type DropdownKey = 'about' | 'academics' | 'admissions' | null;

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('click', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLinkClick = (opts: NavigateOptions) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(opts);
  };

  const navLinkClass = (active: boolean) =>
    `px-2 py-2 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
      active
        ? 'text-secondary bg-surface-soft'
        : 'text-on-surface hover:text-secondary hover:bg-surface-soft'
    }`;

  return (
    <header ref={navRef} className="sticky top-0 z-50 bg-surface border-b border-outline-variant shadow-sm">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="flex items-center justify-between gap-gutter-sm min-h-[76px] py-gutter-sm">
          {/* Left: School Logo + Name + Location Subtitle */}
          <button
            type="button"
            onClick={() => handleLinkClick({ page: 'home' })}
            className="flex items-center gap-gutter-sm min-w-0 group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
          >
            <SchoolImage
              src={SCHOOL_IMAGES.logo}
              alt="Sri Vaishnavi High School Official Logo"
              fallbackLabel="SVHS"
              className="w-11 h-11 md:w-12 md:h-12 object-contain rounded bg-pure-white shrink-0 transition-transform duration-state-change ease-state-change group-hover:scale-[1.03]"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-title text-title-md text-primary leading-tight tracking-tight truncate sm:whitespace-nowrap">
                {SCHOOL_INFO.name}
              </span>
              <span className="font-label text-label-md text-on-surface-variant truncate sm:whitespace-nowrap">
                {SCHOOL_INFO.shortLocation}
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'home' })}
              className={navLinkClass(currentPage === 'home')}
            >
              Home
            </button>

            {/* About Us Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('about')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={openDropdown === 'about'}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown((prev) => (prev === 'about' ? null : 'about'));
                }}
                className="inline-flex items-center gap-0.5 px-2 py-2 rounded font-label text-label-lg text-on-surface hover:text-secondary hover:bg-surface-soft whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <span>About Us</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  expand_more
                </span>
              </button>
              {openDropdown === 'about' && (
                <ul
                  role="menu"
                  className="absolute left-0 top-full pt-gutter-xs w-56 z-50"
                >
                  <div className="rounded-md bg-surface border border-outline-variant shadow-lg py-gutter-sm">
                    <li role="menuitem">
                      <button
                        type="button"
                        onClick={() => handleLinkClick({ page: 'home', sectionId: 'about-story' })}
                        className="w-full text-left block px-gutter-md py-gutter-sm font-body text-body-sm font-medium text-on-surface hover:bg-surface-soft hover:text-secondary transition-colors duration-state-change"
                      >
                        Our Heritage &amp; Vision
                      </button>
                    </li>
                    <li role="menuitem">
                      <button
                        type="button"
                        onClick={() => handleLinkClick({ page: 'home', sectionId: 'about-milestone' })}
                        className="w-full text-left block px-gutter-md py-gutter-sm font-body text-body-sm font-medium text-on-surface hover:bg-surface-soft hover:text-secondary transition-colors duration-state-change"
                      >
                        10 Years of Excellence
                      </button>
                    </li>
                    <li role="menuitem">
                      <button
                        type="button"
                        onClick={() => handleLinkClick({ page: 'home', sectionId: 'why-choose-us' })}
                        className="w-full text-left block px-gutter-md py-gutter-sm font-body text-body-sm font-medium text-on-surface hover:bg-surface-soft hover:text-secondary transition-colors duration-state-change"
                      >
                        Telangana State Board
                      </button>
                    </li>
                  </div>
                </ul>
              )}
            </div>

            {/* Academics Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('academics')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={openDropdown === 'academics'}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown((prev) => (prev === 'academics' ? null : 'academics'));
                }}
                className="inline-flex items-center gap-0.5 px-2 py-2 rounded font-label text-label-lg text-on-surface hover:text-secondary hover:bg-surface-soft whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <span>Academics</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  expand_more
                </span>
              </button>
              {openDropdown === 'academics' && (
                <ul
                  role="menu"
                  className="absolute left-0 top-full pt-gutter-xs w-60 z-50"
                >
                  <div className="rounded-md bg-surface border border-outline-variant shadow-lg py-gutter-sm">
                    <li role="menuitem">
                      <button
                        type="button"
                        onClick={() => handleLinkClick({ page: 'home', sectionId: 'academics-overview' })}
                        className="w-full text-left block px-gutter-md py-gutter-sm font-body text-body-sm font-medium text-on-surface hover:bg-surface-soft hover:text-secondary transition-colors duration-state-change"
                      >
                        Pre-Primary (Nursery – UKG)
                      </button>
                    </li>
                    <li role="menuitem">
                      <button
                        type="button"
                        onClick={() => handleLinkClick({ page: 'home', sectionId: 'academics-overview' })}
                        className="w-full text-left block px-gutter-md py-gutter-sm font-body text-body-sm font-medium text-on-surface hover:bg-surface-soft hover:text-secondary transition-colors duration-state-change"
                      >
                        Primary (1st – 5th Class)
                      </button>
                    </li>
                    <li role="menuitem">
                      <button
                        type="button"
                        onClick={() => handleLinkClick({ page: 'home', sectionId: 'academics-overview' })}
                        className="w-full text-left block px-gutter-md py-gutter-sm font-body text-body-sm font-medium text-on-surface hover:bg-surface-soft hover:text-secondary transition-colors duration-state-change"
                      >
                        Middle School (6th – 8th Class)
                      </button>
                    </li>
                  </div>
                </ul>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'facilities' })}
              className={navLinkClass(currentPage === 'facilities')}
            >
              Facilities
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'team' })}
              className={navLinkClass(currentPage === 'team')}
            >
              Our Team
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'transportation' })}
              className={navLinkClass(currentPage === 'transportation')}
            >
              Transportation
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'gallery' })}
              className={navLinkClass(currentPage === 'gallery')}
            >
              Gallery
            </button>

            {/* Admissions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('admissions')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={openDropdown === 'admissions'}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDropdown((prev) => (prev === 'admissions' ? null : 'admissions'));
                }}
                className={`inline-flex items-center gap-0.5 px-2 py-2 rounded font-label text-label-lg whitespace-nowrap transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                  currentPage === 'admissions'
                    ? 'text-secondary bg-surface-soft'
                    : 'text-on-surface hover:text-secondary hover:bg-surface-soft'
                }`}
              >
                <span>Admissions</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  expand_more
                </span>
              </button>
              {openDropdown === 'admissions' && (
                <ul
                  role="menu"
                  className="absolute right-0 top-full pt-gutter-xs w-56 z-50"
                >
                  <div className="rounded-md bg-surface border border-outline-variant shadow-lg py-gutter-sm">
                    <li role="menuitem">
                      <button
                        type="button"
                        onClick={() => handleLinkClick({ page: 'admissions', sectionId: 'admission-process' })}
                        className="w-full text-left block px-gutter-md py-gutter-sm font-body text-body-sm font-medium text-on-surface hover:bg-surface-soft hover:text-secondary transition-colors duration-state-change"
                      >
                        Admission Process
                      </button>
                    </li>
                    <li role="menuitem">
                      <button
                        type="button"
                        onClick={() => handleLinkClick({ page: 'admissions', sectionId: 'documents-required' })}
                        className="w-full text-left block px-gutter-md py-gutter-sm font-body text-body-sm font-medium text-on-surface hover:bg-surface-soft hover:text-secondary transition-colors duration-state-change"
                      >
                        Documents Required
                      </button>
                    </li>
                    <li role="menuitem">
                      <button
                        type="button"
                        onClick={() => handleLinkClick({ page: 'admissions', sectionId: 'admission-enquiry-form' })}
                        className="w-full text-left block px-gutter-md py-gutter-sm font-body text-body-sm font-medium text-on-surface hover:bg-surface-soft hover:text-secondary transition-colors duration-state-change"
                      >
                        Admission Enquiry
                      </button>
                    </li>
                  </div>
                </ul>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'contact' })}
              className={navLinkClass(currentPage === 'contact')}
            >
              Contact Us
            </button>
          </nav>

          {/* Right Actions: Golden Yellow ENQUIRE NOW + Mobile Hamburger */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'admissions', sectionId: 'admission-enquiry-form' })}
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-accent text-on-accent font-label text-label-lg tracking-wide whitespace-nowrap shadow-sm transition-colors duration-state-change ease-state-change hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 active:scale-[0.99]"
            >
              ENQUIRE NOW
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded text-primary bg-surface-soft hover:bg-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                {mobileOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-outline-variant bg-surface px-gutter-md py-gutter-md shadow-md">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-xs">
            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'home' })}
              className={`text-left px-gutter-md py-2.5 rounded font-label text-label-lg ${
                currentPage === 'home' ? 'text-secondary bg-surface-soft' : 'text-on-surface hover:bg-surface-soft'
              }`}
            >
              Home
            </button>

            {/* Mobile Accordion: About Us */}
            <div className="flex flex-col">
              <button
                type="button"
                aria-expanded={mobileAccordion === 'about'}
                onClick={() => setMobileAccordion((prev) => (prev === 'about' ? null : 'about'))}
                className="flex items-center justify-between px-gutter-md py-2.5 rounded font-label text-label-lg text-on-surface hover:bg-surface-soft transition-colors duration-state-change"
              >
                <span>About Us</span>
                <span
                  className={`material-symbols-outlined text-[20px] transition-transform duration-state-change ${
                    mobileAccordion === 'about' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>
              {mobileAccordion === 'about' && (
                <div className="pl-gutter-lg flex flex-col gap-gutter-xs py-gutter-xs">
                  <button
                    type="button"
                    onClick={() => handleLinkClick({ page: 'home', sectionId: 'about-story' })}
                    className="text-left px-gutter-md py-2 rounded font-body text-body-sm text-on-surface-variant hover:text-secondary hover:bg-surface-soft"
                  >
                    Our Heritage &amp; Vision
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick({ page: 'home', sectionId: 'about-milestone' })}
                    className="text-left px-gutter-md py-2 rounded font-body text-body-sm text-on-surface-variant hover:text-secondary hover:bg-surface-soft"
                  >
                    10 Years of Excellence
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick({ page: 'home', sectionId: 'why-choose-us' })}
                    className="text-left px-gutter-md py-2 rounded font-body text-body-sm text-on-surface-variant hover:text-secondary hover:bg-surface-soft"
                  >
                    Telangana State Board
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Accordion: Academics */}
            <div className="flex flex-col">
              <button
                type="button"
                aria-expanded={mobileAccordion === 'academics'}
                onClick={() => setMobileAccordion((prev) => (prev === 'academics' ? null : 'academics'))}
                className="flex items-center justify-between px-gutter-md py-2.5 rounded font-label text-label-lg text-on-surface hover:bg-surface-soft transition-colors duration-state-change"
              >
                <span>Academics</span>
                <span
                  className={`material-symbols-outlined text-[20px] transition-transform duration-state-change ${
                    mobileAccordion === 'academics' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>
              {mobileAccordion === 'academics' && (
                <div className="pl-gutter-lg flex flex-col gap-gutter-xs py-gutter-xs">
                  <button
                    type="button"
                    onClick={() => handleLinkClick({ page: 'home', sectionId: 'academics-overview' })}
                    className="text-left px-gutter-md py-2 rounded font-body text-body-sm text-on-surface-variant hover:text-secondary hover:bg-surface-soft"
                  >
                    Pre-Primary (Nursery – UKG)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick({ page: 'home', sectionId: 'academics-overview' })}
                    className="text-left px-gutter-md py-2 rounded font-body text-body-sm text-on-surface-variant hover:text-secondary hover:bg-surface-soft"
                  >
                    Primary (1st – 5th Class)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick({ page: 'home', sectionId: 'academics-overview' })}
                    className="text-left px-gutter-md py-2 rounded font-body text-body-sm text-on-surface-variant hover:text-secondary hover:bg-surface-soft"
                  >
                    Middle School (6th – 8th Class)
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'facilities' })}
              className={`text-left px-gutter-md py-2.5 rounded font-label text-label-lg ${
                currentPage === 'facilities'
                  ? 'text-secondary bg-surface-soft'
                  : 'text-on-surface hover:bg-surface-soft'
              }`}
            >
              Facilities
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'team' })}
              className={`text-left px-gutter-md py-2.5 rounded font-label text-label-lg ${
                currentPage === 'team' ? 'text-secondary bg-surface-soft' : 'text-on-surface hover:bg-surface-soft'
              }`}
            >
              Our Team
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'transportation' })}
              className={`text-left px-gutter-md py-2.5 rounded font-label text-label-lg ${
                currentPage === 'transportation'
                  ? 'text-secondary bg-surface-soft'
                  : 'text-on-surface hover:bg-surface-soft'
              }`}
            >
              Transportation
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'gallery' })}
              className={`text-left px-gutter-md py-2.5 rounded font-label text-label-lg ${
                currentPage === 'gallery'
                  ? 'text-secondary bg-surface-soft'
                  : 'text-on-surface hover:bg-surface-soft'
              }`}
            >
              Gallery
            </button>

            {/* Mobile Accordion: Admissions */}
            <div className="flex flex-col">
              <button
                type="button"
                aria-expanded={mobileAccordion === 'admissions'}
                onClick={() => setMobileAccordion((prev) => (prev === 'admissions' ? null : 'admissions'))}
                className={`flex items-center justify-between px-gutter-md py-2.5 rounded font-label text-label-lg transition-colors duration-state-change ${
                  currentPage === 'admissions'
                    ? 'text-secondary bg-surface-soft'
                    : 'text-on-surface hover:bg-surface-soft'
                }`}
              >
                <span>Admissions</span>
                <span
                  className={`material-symbols-outlined text-[20px] transition-transform duration-state-change ${
                    mobileAccordion === 'admissions' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>
              {mobileAccordion === 'admissions' && (
                <div className="pl-gutter-lg flex flex-col gap-gutter-xs py-gutter-xs">
                  <button
                    type="button"
                    onClick={() => handleLinkClick({ page: 'admissions', sectionId: 'admission-process' })}
                    className="text-left px-gutter-md py-2 rounded font-body text-body-sm text-on-surface-variant hover:text-secondary hover:bg-surface-soft"
                  >
                    Admission Guidelines
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick({ page: 'admissions', sectionId: 'admissions-overview' })}
                    className="text-left px-gutter-md py-2 rounded font-body text-body-sm text-on-surface-variant hover:text-secondary hover:bg-surface-soft"
                  >
                    Nursery to 8th Class
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick({ page: 'admissions', sectionId: 'admission-enquiry-form' })}
                    className="text-left px-gutter-md py-2 rounded font-body text-body-sm text-on-surface-variant hover:text-secondary hover:bg-surface-soft"
                  >
                    Admission Enquiry
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick({ page: 'contact' })}
              className={`text-left px-gutter-md py-2.5 rounded font-label text-label-lg ${
                currentPage === 'contact'
                  ? 'text-secondary bg-surface-soft'
                  : 'text-on-surface hover:bg-surface-soft'
              }`}
            >
              Contact Us
            </button>

            <div className="pt-gutter-sm sm:hidden">
              <button
                type="button"
                onClick={() => handleLinkClick({ page: 'admissions', sectionId: 'admission-enquiry-form' })}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent text-on-accent font-label text-label-lg tracking-wide shadow-sm transition-colors duration-state-change ease-state-change hover:bg-accent-hover"
              >
                ENQUIRE NOW
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
