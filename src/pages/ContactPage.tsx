import { FormEvent, useState } from 'react';
import { CLASS_OPTIONS, SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';
import { SchoolImage } from '../components/SchoolImage';

interface ContactErrors {
  parentName?: boolean;
  studentName?: boolean;
  mobileNumber?: boolean;
  emailAddress?: boolean;
  classInterested?: boolean;
}

export function ContactPage() {
  const [parentName, setParentName] = useState('');
  const [studentName, setStudentName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [classInterested, setClassInterested] = useState('');
  const [enquiryMessage, setEnquiryMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedMobile = mobileNumber.replace(/\s+/g, '');
    const trimmedEmail = emailAddress.trim();

    const nextErrors: ContactErrors = {
      parentName: parentName.trim().length < 2,
      studentName: studentName.trim().length < 2,
      mobileNumber: !/^[0-9]{10}$/.test(cleanedMobile),
      emailAddress: trimmedEmail.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail),
      classInterested: !classInterested,
    };

    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    setSubmittedSummary(
      `Enquiry prepared for ${studentName.trim()} (${classInterested}) by ${parentName.trim()}.`
    );
  };

  const handleReset = () => {
    setParentName('');
    setStudentName('');
    setMobileNumber('');
    setEmailAddress('');
    setClassInterested('');
    setEnquiryMessage('');
    setErrors({});
    setSubmittedSummary(null);
  };

  const buildWhatsAppLink = () => {
    const text = `Hello, I have an enquiry for Sri Vaishnavi High School:%0A• Parent Name: ${encodeURIComponent(
      parentName.trim()
    )}%0A• Student Name: ${encodeURIComponent(
      studentName.trim()
    )}%0A• Class: ${encodeURIComponent(classInterested)}%0A• Mobile: ${encodeURIComponent(
      mobileNumber.trim()
    )}${enquiryMessage.trim() ? `%0A• Message: ${encodeURIComponent(enquiryMessage.trim())}` : ''}`;
    return `https://wa.me/91${SCHOOL_INFO.whatsapp}?text=${text}`;
  };

  return (
    <main id="contact-top" className="flex-1 flex flex-col">
      {/* PAGE HERO */}
      <section className="relative min-h-[380px] md:min-h-[420px] flex items-center bg-primary overflow-hidden">
        <SchoolImage
          src={SCHOOL_IMAGES.campusBuilding}
          alt="Sri Vaishnavi High School campus building in Mangapeta, Mulugu District"
          fallbackLabel="Contact Sri Vaishnavi High School"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-deep-navy-blue/95 via-deep-navy-blue/85 to-deep-navy-blue/60"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-section">
          <div className="max-w-3xl flex flex-col items-start gap-gutter-md">
            <span className="inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-deep-navy-blue/80 border border-golden-yellow/50 text-golden-yellow font-label text-label-md uppercase tracking-wider">
              <span
                className="material-symbols-outlined text-[16px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                contact_support
              </span>
              CONTACT US
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-pure-white text-balance">
              Get in Touch With Sri Vaishnavi High School
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-soft-light-blue max-w-prose text-pretty">
              We welcome parents and guardians to reach out by phone, WhatsApp, email, or in person during school hours.
            </p>

            <div className="pt-gutter-xs flex flex-wrap items-center gap-gutter-md">
              <a
                href={SCHOOL_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-whatsapp text-on-whatsapp font-label text-label-lg tracking-wide shadow-md transition-colors duration-state-change ease-state-change hover:bg-whatsapp-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white"
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  chat
                </span>
                <span>Chat With Us on WhatsApp</span>
              </a>

              <a
                href={SCHOOL_INFO.mobileHref}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-accent text-on-accent font-label text-label-lg tracking-wide shadow-md transition-colors duration-state-change ease-state-change hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white"
              >
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  call
                </span>
                <span>Call {SCHOOL_INFO.mobile}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1 & 2: CONTACT INFORMATION CARDS */}
      <section className="bg-surface-soft py-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              DIRECT CONTACT
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              School Contact Information
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Reach our school office directly for admissions, campus visits, or parent enquiries.
            </p>
          </div>

          {/* Top 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md h-full shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-1 hover:shadow-md">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-12 h-12 rounded-md bg-primary text-pure-white flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[24px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    call
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-primary">Call Us</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Speak directly with the school office during working hours.
                  </p>
                </div>
              </div>
              <a
                href={SCHOOL_INFO.mobileHref}
                className="inline-flex items-center gap-gutter-sm font-title text-title-md text-secondary hover:text-primary transition-colors duration-state-change tabular-nums"
              >
                <span>{SCHOOL_INFO.mobile}</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_outward
                </span>
              </a>
            </article>

            <article className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md h-full shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-1 hover:shadow-md">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-12 h-12 rounded-md bg-whatsapp text-on-whatsapp flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[24px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    chat
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-primary">WhatsApp Us</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Message us on WhatsApp at {SCHOOL_INFO.whatsapp} for quick enquiries.
                  </p>
                </div>
              </div>
              <a
                href={SCHOOL_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-whatsapp text-on-whatsapp font-label text-label-lg hover:bg-whatsapp-hover transition-colors duration-state-change self-start"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  chat
                </span>
                <span>WhatsApp: {SCHOOL_INFO.whatsapp}</span>
              </a>
            </article>

            <article className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md h-full shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-1 hover:shadow-md">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-12 h-12 rounded-md bg-secondary text-pure-white flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-[24px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    mail
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-primary">Email Us</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Send admission questions or general enquiries by email.
                  </p>
                </div>
              </div>
              <a
                href={SCHOOL_INFO.emailHref}
                className="inline-flex items-center gap-gutter-sm font-title text-title-md text-secondary hover:text-primary transition-colors duration-state-change break-all"
              >
                <span>{SCHOOL_INFO.email}</span>
                <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                  arrow_outward
                </span>
              </a>
            </article>
          </div>

          {/* Bottom 2 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            <article className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex items-start gap-gutter-md h-full shadow-sm">
              <div className="w-12 h-12 rounded-md bg-accent text-on-accent flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  location_on
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-primary">Visit Our School</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {SCHOOL_INFO.fullAddress}.
                </p>
              </div>
            </article>

            <article className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex items-start gap-gutter-md h-full shadow-sm">
              <div className="w-12 h-12 rounded-md bg-primary text-pure-white flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  schedule
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-primary">School Timings</h3>
                <p className="font-body text-body-md text-on-surface tabular-nums">
                  {SCHOOL_INFO.timings}
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Working Days: {SCHOOL_INFO.workingDays}
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 3, 4 & 6: FIND OUR SCHOOL */}
      <section id="find-our-school" className="bg-surface py-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              CAMPUS LOCATION
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Find Our School
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {SCHOOL_INFO.fullAddress}.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            {/* Left: Actual School Building Photograph + Address Summary */}
            <div className="lg:col-span-6 rounded-xl bg-surface-container border border-outline-variant overflow-hidden shadow-sm flex flex-col h-full">
              <SchoolImage
                src={SCHOOL_IMAGES.campusBuilding}
                alt="Sri Vaishnavi High School building and campus grounds in Mangapeta"
                fallbackLabel="School Campus"
                className="w-full h-72 object-cover object-center"
              />
              <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-primary">{SCHOOL_INFO.name}</h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {SCHOOL_INFO.streetAddress}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    Open {SCHOOL_INFO.workingDays} · {SCHOOL_INFO.timings}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                  <a
                    href={SCHOOL_INFO.whatsappHref}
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
                    <span>Chat With Us on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Campus Map Card & Directions */}
            <div className="lg:col-span-6 rounded-xl bg-surface-soft border border-outline-variant p-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-md h-full min-h-[360px]">
              <div className="w-16 h-16 rounded-full bg-primary text-pure-white flex items-center justify-center shadow-sm">
                <span
                  className="material-symbols-outlined text-[32px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  map
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs max-w-md">
                <h3 className="font-title text-title-lg text-primary">Campus Directions</h3>
                <p className="font-body text-body-md text-on-surface text-pretty">
                  {SCHOOL_INFO.fullAddress}.
                </p>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  Located near the Police Station in Mangapeta, Mulugu District, easily accessible for families from surrounding villages.
                </p>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Mangapeta+Mulugu+District+Telangana+506172"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-primary text-pure-white font-label text-label-lg hover:bg-secondary transition-colors duration-state-change shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  directions
                </span>
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CONTACT / ADMISSION ENQUIRY FORM */}
      <section id="contact-enquiry-form" className="bg-surface-soft py-section">
        <div className="max-w-4xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              SEND A MESSAGE
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Contact &amp; Admission Enquiry
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Have a question about admissions for Nursery to 8th Class? Fill in the details below or message us directly on WhatsApp.
            </p>
          </div>

          <div className="rounded-xl bg-surface border border-outline-variant p-gutter-lg md:p-gutter-xl shadow-md">
            {!submittedSummary ? (
              <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                {/* Parent's Name */}
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="contact-parent-name" className="font-label text-label-md text-primary">
                    Parent&apos;s Name <span className="text-error" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-parent-name"
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="Enter parent's full name"
                    className={`w-full rounded border bg-surface text-on-surface font-body text-body-md px-gutter-md py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary ${
                      errors.parentName ? 'border-error' : 'border-outline'
                    }`}
                  />
                  {errors.parentName && (
                    <span className="font-body text-body-sm text-error">
                      Please enter the parent&apos;s name.
                    </span>
                  )}
                </div>

                {/* Student's Name */}
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="contact-student-name" className="font-label text-label-md text-primary">
                    Student&apos;s Name <span className="text-error" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-student-name"
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter student's full name"
                    className={`w-full rounded border bg-surface text-on-surface font-body text-body-md px-gutter-md py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary ${
                      errors.studentName ? 'border-error' : 'border-outline'
                    }`}
                  />
                  {errors.studentName && (
                    <span className="font-body text-body-sm text-error">
                      Please enter the student&apos;s name.
                    </span>
                  )}
                </div>

                {/* Mobile Number */}
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="contact-mobile-number" className="font-label text-label-md text-primary">
                    Mobile Number <span className="text-error" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-mobile-number"
                    type="tel"
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="Enter 10-digit mobile number"
                    className={`w-full rounded border bg-surface text-on-surface font-body text-body-md px-gutter-md py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary ${
                      errors.mobileNumber ? 'border-error' : 'border-outline'
                    }`}
                  />
                  {errors.mobileNumber && (
                    <span className="font-body text-body-sm text-error">
                      Please enter a valid 10-digit mobile number.
                    </span>
                  )}
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="contact-email-address" className="font-label text-label-md text-primary">
                    Email Address <span className="text-on-surface-variant">(optional)</span>
                  </label>
                  <input
                    id="contact-email-address"
                    type="email"
                    value={emailAddress}
                    onChange={(e) => setEmailAddress(e.target.value)}
                    placeholder="Enter email address"
                    className={`w-full rounded border bg-surface text-on-surface font-body text-body-md px-gutter-md py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary ${
                      errors.emailAddress ? 'border-error' : 'border-outline'
                    }`}
                  />
                  {errors.emailAddress && (
                    <span className="font-body text-body-sm text-error">
                      Please enter a valid email address.
                    </span>
                  )}
                </div>

                {/* Class Interested In */}
                <div className="md:col-span-2 flex flex-col gap-gutter-xs">
                  <label htmlFor="contact-class-interested" className="font-label text-label-md text-primary">
                    Class Interested In <span className="text-error" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="contact-class-interested"
                    required
                    value={classInterested}
                    onChange={(e) => setClassInterested(e.target.value)}
                    className={`w-full rounded border bg-surface text-on-surface font-body text-body-md px-gutter-md py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary ${
                      errors.classInterested ? 'border-error' : 'border-outline'
                    }`}
                  >
                    <option value="">Select class (Nursery to 8th Class)</option>
                    {CLASS_OPTIONS.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                  {errors.classInterested && (
                    <span className="font-body text-body-sm text-error">
                      Please select the class interested in.
                    </span>
                  )}
                </div>

                {/* Message / Enquiry */}
                <div className="md:col-span-2 flex flex-col gap-gutter-xs">
                  <label htmlFor="contact-enquiry-message" className="font-label text-label-md text-primary">
                    Message / Enquiry
                  </label>
                  <textarea
                    id="contact-enquiry-message"
                    rows={4}
                    value={enquiryMessage}
                    onChange={(e) => setEnquiryMessage(e.target.value)}
                    placeholder="Write your question or enquiry here"
                    className="w-full rounded border border-outline bg-surface text-on-surface font-body text-body-md px-gutter-md py-2.5 focus:outline-none focus:ring-2 focus:ring-secondary"
                  />
                </div>

                <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-xs">
                  <p className="font-body text-body-sm text-on-surface-variant">
                    We respond during school hours ({SCHOOL_INFO.timings}, {SCHOOL_INFO.workingDays}).
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-accent text-on-accent font-label text-label-lg tracking-wide whitespace-nowrap shadow-md transition-colors duration-state-change ease-state-change hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 active:scale-[0.99]"
                  >
                    Submit Enquiry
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
                    Enquiry Ready to Send
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {submittedSummary}
                  </p>
                  <p className="font-body text-body-sm text-primary pt-gutter-xs">
                    To reach the school right away, send this enquiry on WhatsApp or call {SCHOOL_INFO.mobile}.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-gutter-md">
                  <a
                    href={buildWhatsAppLink()}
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
                    Fill Another Enquiry
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
