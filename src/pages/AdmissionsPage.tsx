import { FormEvent, useState } from 'react';
import { CLASS_OPTIONS, NavigateOptions, SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';
import { SchoolImage } from '../components/SchoolImage';

interface AdmissionsPageProps {
  onNavigate: (opts: NavigateOptions) => void;
}

interface AdmissionErrors {
  parentName?: boolean;
  studentName?: boolean;
  studentDob?: boolean;
  admissionClass?: boolean;
  parentMobile?: boolean;
  parentEmail?: boolean;
  villageLocation?: boolean;
}

export function AdmissionsPage({ onNavigate }: AdmissionsPageProps) {
  const [parentName, setParentName] = useState('');
  const [studentName, setStudentName] = useState('');
  const [studentDob, setStudentDob] = useState('');
  const [admissionClass, setAdmissionClass] = useState('');
  const [parentMobile, setParentMobile] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [villageLocation, setVillageLocation] = useState('');
  const [previousSchool, setPreviousSchool] = useState('');
  const [additionalMessage, setAdditionalMessage] = useState('');
  const [errors, setErrors] = useState<AdmissionErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedMobile = parentMobile.replace(/\s+/g, '');
    const trimmedEmail = parentEmail.trim();

    const nextErrors: AdmissionErrors = {
      parentName: parentName.trim().length < 2,
      studentName: studentName.trim().length < 2,
      studentDob: !studentDob,
      admissionClass: !admissionClass,
      parentMobile: !/^[0-9]{10}$/.test(cleanedMobile),
      parentEmail: trimmedEmail.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail),
      villageLocation: villageLocation.trim().length < 2,
    };

    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    setSubmittedSummary(
      `Enquiry prepared for ${studentName.trim()} (${admissionClass}) from ${villageLocation.trim()}, submitted by ${parentName.trim()}.`
    );
  };

  const handleReset = () => {
    setParentName('');
    setStudentName('');
    setStudentDob('');
    setAdmissionClass('');
    setParentMobile('');
    setParentEmail('');
    setVillageLocation('');
    setPreviousSchool('');
    setAdditionalMessage('');
    setErrors({});
    setSubmittedSummary(null);
  };

  const buildWhatsAppSummaryLink = () => {
    const msg = `Hello, I would like to submit an Admission Enquiry for Sri Vaishnavi High School:%0A• Parent Name: ${encodeURIComponent(
      parentName.trim()
    )}%0A• Student Name: ${encodeURIComponent(
      studentName.trim()
    )}%0A• Date of Birth: ${encodeURIComponent(studentDob)}%0A• Class: ${encodeURIComponent(
      admissionClass
    )}%0A• Mobile: ${encodeURIComponent(
      parentMobile.trim()
    )}%0A• Village/Location: ${encodeURIComponent(villageLocation.trim())}`;
    return `https://wa.me/91${SCHOOL_INFO.whatsapp}?text=${msg}`;
  };

  const scrollToForm = () => {
    const el = document.getElementById('admission-enquiry-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main id="admissions-top" className="flex-1 flex flex-col">
      {/* PAGE HERO */}
      <section className="relative min-h-[440px] md:min-h-[500px] flex items-center bg-primary overflow-hidden">
        <SchoolImage
          src={SCHOOL_IMAGES.heroAssembly}
          alt="Sri Vaishnavi High School campus and morning assembly in Magapet, Mulugu District"
          fallbackLabel="Admissions"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-deep-navy-blue/90 via-deep-navy-blue/80 to-deep-navy-blue/50"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-section">
          <div className="max-w-3xl flex flex-col items-start gap-gutter-md">
            <span className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-deep-navy-blue/75 border border-golden-yellow/50 text-golden-yellow font-label text-label-md uppercase tracking-wider">
              <span
                className="material-symbols-outlined text-[16px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                school
              </span>
              ADMISSIONS
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-pure-white text-balance">
              Give Your Child a Bright Beginning
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-soft-light-blue max-w-prose text-pretty">
              Join Sri Vaishnavi High School and discover an environment focused on education, values and student development.
            </p>

            <div className="pt-gutter-xs">
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-accent text-on-accent font-label text-label-lg tracking-wide shadow-md transition-colors duration-state-change ease-state-change hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-[0.99]"
              >
                <span>ENQUIRE FOR ADMISSION</span>
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: ADMISSIONS OVERVIEW */}
      <section id="admissions-overview" className="bg-surface-soft py-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              SCHOOL OVERVIEW
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Admissions Overview
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {[
              {
                icon: 'stairs',
                bg: 'bg-primary text-pure-white',
                label: 'Classes Offered',
                title: 'Nursery to 8th Class.',
              },
              {
                icon: 'translate',
                bg: 'bg-secondary text-pure-white',
                label: 'Instruction',
                title: 'English Medium.',
              },
              {
                icon: 'menu_book',
                bg: 'bg-accent text-on-accent',
                label: 'Curriculum',
                title: 'Telangana State Board.',
              },
              {
                icon: 'groups',
                bg: 'bg-primary text-pure-white',
                label: 'Environment',
                title: 'Co-educational School.',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex items-center gap-gutter-md shadow-sm h-full"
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
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-secondary uppercase tracking-wider">
                    {item.label}
                  </span>
                  <h3 className="font-title text-title-md text-primary">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: WHY CHOOSE OUR SCHOOL? */}
      <section className="bg-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              WHY SRI VAISHNAVI
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Why Choose Our School?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {[
              {
                icon: 'school',
                bg: 'bg-primary text-pure-white',
                title: 'Quality Education.',
                body: 'English-medium instruction focused on clear concepts, strong academic foundations, and steady progress from Nursery to 8th Class.',
              },
              {
                icon: 'verified_user',
                bg: 'bg-secondary text-pure-white',
                title: 'Discipline and Values.',
                body: 'Encouraging respect, responsibility, good habits, and positive character in everyday school life.',
              },
              {
                icon: 'trending_up',
                bg: 'bg-accent text-on-accent',
                title: 'Student Development.',
                body: 'Supporting curiosity, creativity, cultural participation, and confidence alongside classroom academics.',
              },
              {
                icon: 'favorite',
                bg: 'bg-primary text-pure-white',
                title: 'Supportive Learning Environment.',
                body: 'Attentive guidance from dedicated teachers in a welcoming campus atmosphere in Magapet, Mulugu District.',
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md h-full shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-1 hover:shadow-md"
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
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {item.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: ADMISSION PROCESS */}
      <section id="admission-process" className="bg-surface-soft py-section border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              HOW TO APPLY
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Admission Process
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              Follow these four simple steps to complete enrollment at Sri Vaishnavi High School.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {[
              {
                step: 'Step 1',
                icon: 'edit_note',
                title: 'Make an Enquiry',
                body: 'Share basic student and parent details using the enquiry form below or by reaching out to the school office.',
              },
              {
                step: 'Step 2',
                icon: 'forum',
                title: 'Contact the School',
                body: 'Speak with the school administration regarding class placement, timings, and required documents.',
              },
              {
                step: 'Step 3',
                icon: 'location_on',
                title: 'Visit the School',
                body: 'Visit our campus in Magapet, Mulugu District with your child to see the classrooms and meet the team.',
              },
              {
                step: 'Step 4',
                icon: 'task_alt',
                title: 'Complete the Admission Formalities',
                body: 'Submit the confirmed admission form and required documents at the school office to complete enrollment.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md h-full shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="px-gutter-md py-1 rounded-full bg-surface-soft text-secondary font-label text-label-md uppercase tracking-wider">
                    {item.step}
                  </span>
                  <span className="material-symbols-outlined text-[24px] text-primary" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-primary">{item.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: DOCUMENTS REQUIRED */}
      <section id="documents-required" className="bg-surface py-section border-b border-outline-variant">
        <div className="max-w-5xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              CHECKLIST
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Documents Required
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Please prepare the following general documents for reference. Final document requirements are confirmed with the school office.
            </p>
          </div>

          <div className="rounded-xl bg-surface-container border border-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {[
                'Student Birth Certificate.',
                'Previous School Records, if applicable.',
                'Student Passport-size Photographs.',
                'Parent/Guardian Contact Information.',
                'Other documents as instructed by the school.',
              ].map((doc, idx) => (
                <li
                  key={doc}
                  className={`${
                    idx === 4 ? 'md:col-span-2' : ''
                  } flex items-start gap-gutter-sm p-gutter-md rounded-lg bg-surface border border-outline-variant`}
                >
                  <span
                    className="material-symbols-outlined text-[22px] text-secondary shrink-0 mt-0.5"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span className="font-body text-body-md text-on-surface">{doc}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-start gap-gutter-sm p-gutter-md rounded-lg bg-surface-soft border border-outline-variant">
              <span className="material-symbols-outlined text-[20px] text-primary shrink-0 mt-0.5" aria-hidden="true">
                info
              </span>
              <p className="font-body text-body-sm text-primary text-pretty">
                Final document requirements must be confirmed directly with Sri Vaishnavi High School during your admission enquiry or campus visit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: ADMISSION ENQUIRY FORM */}
      <section id="admission-enquiry-form" className="bg-surface-soft py-section">
        <div className="max-w-4xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              ENQUIRY FORM
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Admission Enquiry Form
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Fill in the details below to prepare an admission enquiry for Sri Vaishnavi High School (Nursery to 8th Class).
            </p>
          </div>

          <div className="rounded-xl bg-surface border border-outline-variant p-gutter-lg md:p-gutter-xl shadow-md">
            {!submittedSummary ? (
              <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                {/* Parent/Guardian Name */}
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="parent-name" className="font-label text-label-md text-primary">
                    Parent/Guardian Name <span className="text-error" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="parent-name"
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="Enter parent or guardian full name"
                    className={`w-full rounded border bg-surface text-on-surface font-body text-body-md px-gutter-md py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary ${
                      errors.parentName ? 'border-error' : 'border-outline'
                    }`}
                  />
                  {errors.parentName && (
                    <span className="font-body text-body-sm text-error">
                      Please enter the parent or guardian name.
                    </span>
                  )}
                </div>

                {/* Student Name */}
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="student-name" className="font-label text-label-md text-primary">
                    Student Name <span className="text-error" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter student full name"
                    className={`w-full rounded border bg-surface text-on-surface font-body text-body-md px-gutter-md py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary ${
                      errors.studentName ? 'border-error' : 'border-outline'
                    }`}
                  />
                  {errors.studentName && (
                    <span className="font-body text-body-sm text-error">
                      Please enter the student name.
                    </span>
                  )}
                </div>

                {/* Date of Birth */}
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="student-dob" className="font-label text-label-md text-primary">
                    Date of Birth <span className="text-error" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="student-dob"
                    type="date"
                    required
                    value={studentDob}
                    onChange={(e) => setStudentDob(e.target.value)}
                    className={`w-full rounded border bg-surface text-on-surface font-body text-body-md px-gutter-md py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary ${
                      errors.studentDob ? 'border-error' : 'border-outline'
                    }`}
                  />
                  {errors.studentDob && (
                    <span className="font-body text-body-sm text-error">
                      Please select the student&apos;s date of birth.
                    </span>
                  )}
                </div>

                {/* Class Seeking Admission */}
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="admission-class" className="font-label text-label-md text-primary">
                    Class Seeking Admission <span className="text-error" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="admission-class"
                    required
                    value={admissionClass}
                    onChange={(e) => setAdmissionClass(e.target.value)}
                    className={`w-full rounded border bg-surface text-on-surface font-body text-body-md px-gutter-md py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary ${
                      errors.admissionClass ? 'border-error' : 'border-outline'
                    }`}
                  >
                    <option value="">Select class (Nursery to 8th)</option>
                    {CLASS_OPTIONS.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                  {errors.admissionClass && (
                    <span className="font-body text-body-sm text-error">
                      Please select the class seeking admission.
                    </span>
                  )}
                </div>

                {/* Parent Mobile Number */}
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="parent-mobile" className="font-label text-label-md text-primary">
                    Parent Mobile Number <span className="text-error" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="parent-mobile"
                    type="tel"
                    required
                    value={parentMobile}
                    onChange={(e) => setParentMobile(e.target.value)}
                    placeholder="Enter 10-digit mobile number"
                    className={`w-full rounded border bg-surface text-on-surface font-body text-body-md px-gutter-md py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary ${
                      errors.parentMobile ? 'border-error' : 'border-outline'
                    }`}
                  />
                  {errors.parentMobile && (
                    <span className="font-body text-body-sm text-error">
                      Please enter a valid 10-digit mobile number.
                    </span>
                  )}
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="parent-email" className="font-label text-label-md text-primary">
                    Email Address <span className="text-on-surface-variant">(optional)</span>
                  </label>
                  <input
                    id="parent-email"
                    type="email"
                    value={parentEmail}
                    onChange={(e) => setParentEmail(e.target.value)}
                    placeholder="Enter email address"
                    className={`w-full rounded border bg-surface text-on-surface font-body text-body-md px-gutter-md py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary ${
                      errors.parentEmail ? 'border-error' : 'border-outline'
                    }`}
                  />
                  {errors.parentEmail && (
                    <span className="font-body text-body-sm text-error">
                      Please enter a valid email address.
                    </span>
                  )}
                </div>

                {/* Village/Location */}
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="village-location" className="font-label text-label-md text-primary">
                    Village/Location <span className="text-error" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="village-location"
                    type="text"
                    required
                    value={villageLocation}
                    onChange={(e) => setVillageLocation(e.target.value)}
                    placeholder="Enter village or town name"
                    className={`w-full rounded border bg-surface text-on-surface font-body text-body-md px-gutter-md py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary ${
                      errors.villageLocation ? 'border-error' : 'border-outline'
                    }`}
                  />
                  {errors.villageLocation && (
                    <span className="font-body text-body-sm text-error">
                      Please enter your village or location.
                    </span>
                  )}
                </div>

                {/* Previous School */}
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="previous-school" className="font-label text-label-md text-primary">
                    Previous School <span className="text-on-surface-variant">(optional)</span>
                  </label>
                  <input
                    id="previous-school"
                    type="text"
                    value={previousSchool}
                    onChange={(e) => setPreviousSchool(e.target.value)}
                    placeholder="Enter previous school name, if applicable"
                    className="w-full rounded border border-outline bg-surface text-on-surface font-body text-body-md px-gutter-md py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary"
                  />
                </div>

                {/* Additional Message */}
                <div className="md:col-span-2 flex flex-col gap-gutter-xs">
                  <label htmlFor="additional-message" className="font-label text-label-md text-primary">
                    Additional Message
                  </label>
                  <textarea
                    id="additional-message"
                    rows={4}
                    value={additionalMessage}
                    onChange={(e) => setAdditionalMessage(e.target.value)}
                    placeholder="Share any questions regarding classes, transport, or school visits"
                    className="w-full rounded border border-outline bg-surface text-on-surface font-body text-body-md px-gutter-md py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary"
                  />
                </div>

                <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-xs">
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Need immediate assistance? Call {SCHOOL_INFO.mobile} or chat on WhatsApp at {SCHOOL_INFO.whatsapp}.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-accent text-on-accent font-label text-label-lg tracking-wide whitespace-nowrap shadow-md transition-colors duration-state-change ease-state-change hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 active:scale-[0.99]"
                  >
                    SUBMIT ENQUIRY
                  </button>
                </div>
              </form>
            ) : (
              <div className="rounded-lg bg-surface-soft border border-secondary/30 p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
                <div className="w-14 h-14 rounded-full bg-secondary text-pure-white flex items-center justify-center">
                  <span
                    className="material-symbols-outlined text-[28px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs max-w-lg">
                  <h3 className="font-headline text-headline-md text-primary">
                    Admission Enquiry Prepared
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {submittedSummary}
                  </p>
                  <p className="font-body text-body-sm text-primary pt-gutter-xs">
                    You can send these details directly to our admissions team on WhatsApp or call {SCHOOL_INFO.mobile} during school hours ({SCHOOL_INFO.timings}).
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-gutter-md">
                  <a
                    href={buildWhatsAppSummaryLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-whatsapp text-on-whatsapp font-label text-label-lg hover:bg-whatsapp-hover transition-colors duration-state-change"
                  >
                    <span
                      className="material-symbols-outlined text-[18px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      chat
                    </span>
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded border border-secondary text-secondary font-label text-label-lg hover:bg-surface transition-colors duration-state-change"
                  >
                    SUBMIT ANOTHER ENQUIRY
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 6: FINAL CTA */}
      <section id="admission-cta" className="bg-primary text-pure-white py-section border-t border-royal-blue">
        <div className="max-w-5xl mx-auto px-gutter-md md:px-gutter-lg text-center flex flex-col items-center gap-gutter-lg">
          <div className="w-16 h-1 rounded-full bg-accent" aria-hidden="true" />

          <div className="flex flex-col items-center gap-gutter-md max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white text-balance">
              Your Child&apos;s Journey Starts Here
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-soft-light-blue text-pretty">
              Get in touch with Sri Vaishnavi High School to learn more about admissions.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-gutter-md">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-accent text-on-accent font-label text-label-lg tracking-wide shadow-md transition-colors duration-state-change ease-state-change hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary active:scale-[0.99]"
            >
              <span>CONTACT US</span>
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>

            <a
              href={SCHOOL_INFO.mobileHref}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded border border-soft-light-blue/40 bg-deep-navy-blue/50 text-pure-white font-label text-label-lg tracking-wide hover:bg-royal-blue/60 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                call
              </span>
              <span>CALL {SCHOOL_INFO.mobile}</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
