import type { UiDictionary } from '@/content/ar/ui';

/**
 * English UI dictionary (draft editorial translation prepared for institutional review — D-10).
 * Keeps structure, tone, and UX clarity aligned with the Arabic-first baseline.
 */
export const enDictionary: UiDictionary = {
  brand: {
    name: 'Alqaser Educational Space',
    shortName: 'Alqaser',
    tagline: 'You Are Not Alone',
    location: 'Gaza, Palestine',
    description:
      'An educational and community space in Gaza supporting university students and youth with a quiet study environment, specialized training, and digital skills development.',
  },
  skipToContent: 'Skip to main content',
  reviewMode: {
    bannerTitle: 'Content preview',
    bannerBody:
      'Internal preview of unpublished content.',
    badgePending: 'Pending review',
    badgeDraftTranslation: 'Draft translation',
    badgeConsentPending: 'From the Alqaser archive',
    badgeRightsPending: 'Published documentation',
    badgeUnverifiedMetric: 'Unverified legacy figure',
  },
  nav: {
    ariaLabel: 'Main navigation',
    mobileMenuOpen: 'Open menu',
    mobileMenuClose: 'Close menu',
    mobileDrawerTitle: 'Site navigation',
    home: 'Home',
    about: 'About',
    programs: 'Programs',
    news: 'News & Events',
    partners: 'Partners',
    gallery: 'Gallery',
    contact: 'Contact',
    privacy: 'Privacy',
    joinCta: 'Apply now',
    switchLanguage: 'العربية',
    switchLanguageAria: 'العربية — Switch language to Arabic',
    portalNoteTitle: 'Student Portal & Admin',
    portalNoteBody: 'Scheduled for upcoming platform phases.',
  },
  footer: {
    navHeading: 'Site pages',
    infoHeading: 'Contact & location',
    languagesHeading: 'Languages',
    arabicLabel: 'العربية (Primary)',
    englishLabel: 'English',
    legalHeading: 'Governance & privacy',
    privacyDraftLink: 'Privacy information',
    contactUnverifiedNote:
      'Published contact information for Alqaser Educational Space.',
    copyright: '© {year} Alqaser Educational Space. All rights reserved.',
    builtNote: 'Public website interface — Alqaser Digital Platform.',
  },
  common: {
    learnMore: 'Learn more',
    viewDetails: 'View details',
    explorePrograms: 'Explore programs',
    applyNow: 'Apply now',
    applyForProgram: 'Submit application',
    partnerInquiry: 'Request a partnership',
    contactUs: 'Contact us',
    backHome: 'Back to home',
    backToPrograms: 'Back to programs',
    backToNews: 'Back to news',
    close: 'Close',
    previous: 'Previous',
    next: 'Next',
    breadcrumbAria: 'Breadcrumb',
    externalLinkNote: '(opens in a new tab)',
    placeholderFrameEyebrow: 'From Alqaser’s archive',
    placeholderFrameNote:
      'Photographs from Alqaser.',
  },
  home: {
    metaTitle: 'Home — You Are Not Alone',
    metaDescription:
      'Alqaser Educational Space in Gaza: quiet study environment, reliable power and internet, specialized training, and digital skills for university students and youth.',
    heroEyebrow: 'Alqaser Educational Space · Gaza, Palestine',
    heroTitle: 'A space to keep your journey going.',
    heroSubtitle:
      'Alqaser Educational Space in Gaza offers university students a quiet place to study, a seat, electricity and internet at no cost, alongside learning and development tracks.',
    heroPrimaryCta: 'Request a seat',
    heroSecondaryCta: 'Explore programs',
    heroImageCaption: 'Moments from Alqaser Educational Space',
    introEyebrow: 'About us',
    introHeadline: 'A place to keep learning, growing, and moving forward',
    introBody:
      'Because we believe the student is the cornerstone, Alqaser grew out of genuine academic need to enable university students and young people to continue their education and build their future with dignity.',
    introCta: 'Read our story',
    impactEyebrow: 'Impact & transparency',
    impactHeadline: 'Impact, documented in the original public materials',
    impactPendingTitle: 'Alqaser impact indicators',
    impactPendingBody:
      'Each indicator has its own unit.',
    impactPreviewNote:
      'Each metric is shown in its own unit.',
    servicesEyebrow: 'What we offer',
    servicesHeadline: 'An integrated environment for study and practical learning',
    servicesDescription:
      'Five core service pillars anchor how the space supports university students and youth in Gaza.',
    programsEyebrow: 'Educational programs',
    programsHeadline: 'Programs that build skills and open new horizons',
    programsEmptyTitle: 'Explore published learning programs',
    programsEmptyBody:
      'Explore the published learning tracks and their details. Enrollment in a cohort depends on availability and review by the Alqaser team.',
    spaceEyebrow: 'Inside the space',
    spaceHeadline: 'Thoughtful details designed for deep focus',
    spaceDescription:
      'Study rooms and learning setups are arranged to balance quiet individual concentration with collaborative workshops.',
    spaceCta: 'Browse gallery',
    partnersEyebrow: 'Our partners',
    partnersHeadline: 'Collaboration that expands educational opportunity',
    partnersEmptyTitle: 'Organizations referenced in Alqaser’s published materials',
    partnersEmptyBody:
      'This page presents the organizations and collaboration areas referenced in Alqaser’s published materials.',
    partnersCta: 'Partners & inquiry page',
    finalCtaEyebrow: 'Next step',
    finalCtaHeadline: 'Your next milestone starts here',
    finalCtaBody:
      'Submit a student application or institutional partnership request for review by the Alqaser team. Submitting a request does not guarantee admission.',
    finalCtaButton: 'Apply now',
    finalCtaSecondary: 'Contact us',
  },
  about: {
    metaTitle: 'About Alqaser',
    metaDescription: 'The story, published vision, and core services of Alqaser Educational Space in Gaza.',
    eyebrow: 'About Alqaser',
    heroHeadline: 'A space shaped by a real need',
    heroSubtitle: 'An independent educational space in Gaza placing students at the center of its work and supporting steady conditions for learning and growth.',
    storyHeading: 'Our story',
    visionHeading: 'Our vision',
    servicesHeading: 'What we do',
    servicesSubtitle: 'The core service groups that shape the space’s activities.',
    teamHeading: 'Our team',
    teamSubtitle: 'A collective photograph of Alqaser’s team as featured in the institution’s published materials.',
    teamEmptyTitle: 'Alqaser team photograph',
    teamEmptyBody: 'A collective moment from the Alqaser Educational Space team.',
    ctaHeadline: 'Explore programs or connect with Alqaser',
    ctaBody: 'Explore the published learning tracks or contact the Alqaser team to ask about available opportunities.',
  },
  programs: {
    metaTitle: 'Educational Programs',
    metaDescription:
      'Explore verified educational and training programs at Alqaser Educational Space and their registration status.',
    eyebrow: 'Educational programs',
    heroHeadline: 'Programs that build skills and open new horizons',
    heroSubtitle:
      'Only institutionally confirmed programs are displayed publicly. Enrollment requires administrative review and approval.',
    filterCategory: 'Category',
    filterStatus: 'Status',
    filterAll: 'All',
    categoryDigitalEconomy: 'Freelancing & digital economy',
    statusDraft: 'Draft under review',
    statusPublished: 'Published',
    statusActive: 'Active',
    statusCompleted: 'Completed',
    registrationClosed: 'Registration currently closed',
    registrationOpen: 'Open for applications',
    hoursUnverified: 'Training hours pending verification',
    hoursLabel: '{hours} training hours',
    emptyTitle: 'No verified programs are published yet',
    emptyBody:
      'We do not publish fictional courses or unconfirmed schedules. Approved cohorts will appear here once finalized.',
    emptyFilteredTitle: 'No programs match the selected filters',
    emptyFilteredBody: 'Adjust the category or status filter to view available records.',
    resetFilters: 'Reset filters',
    enrollmentRule:
      'Admission note: Submitting an application does not guarantee acceptance or create a student account automatically. Every request is reviewed by the Alqaser team.',
    detailNotFound: 'Program unavailable',
    detailObjectives: 'Objectives',
    detailSkills: 'Target skills',
    detailEligibility: 'Eligibility & admission',
    detailFactsHeading: 'Program overview',
    detailDuration: 'Training duration',
    detailAudience: 'Intended audience',
    detailSchedule: 'Schedule',
    detailStatus: 'Approval status',
    detailRegistration: 'Registration status',
    contactAboutProgram: 'Ask about this program',
  },
  news: {
    metaTitle: 'News & Events',
    metaDescription:
      'Official record of verified news and events from Alqaser Educational Space.',
    eyebrow: 'News & events',
    heroHeadline: 'Official record of activities and updates',
    heroSubtitle:
      'Only verified and approved institutional announcements are published here — never invented stories or dates.',
    emptyTitle: 'No verified news or events published yet',
    emptyBody:
      'No approved news articles have been published by management yet. Official updates will appear here once the CMS workflow launches.',
    shareHeading: 'Share this article',
    copyLink: 'Copy link',
    linkCopied: 'Link copied',
    relatedHeading: 'Related updates',
    publishedOn: 'Published on',
  },
  partners: {
    metaTitle: 'Our Partners',
    metaDescription:
      'Collaborations and institutional partnerships supporting students and youth at Alqaser Educational Space.',
    eyebrow: 'Our partners',
    heroHeadline: 'Partnerships that strengthen access to education',
    heroSubtitle:
      'Organizations collaborating with Alqaser.',
    emptyTitle: 'Organizations referenced in Alqaser’s published materials',
    emptyBody:
      'A clear overview of the organizations named in Alqaser’s published materials and the collaboration references recorded there.',
    documentationHeading: 'MOU documentation',
    documentationNote:
      'A published memorandum-of-understanding graphic documenting cooperation between Alqaser and PITA.',
    ctaHeadline: 'Represent an organization interested in collaborating?',
    ctaBody:
      'Submit an introductory partnership request outlining your proposed collaboration so our team can follow up.',
    ctaButton: 'Request a partnership',
  },
  gallery: {
    metaTitle: 'Photo Gallery',
    metaDescription:
      'Authentic documentary photography from Alqaser Educational Space, study halls, and workshops.',
    eyebrow: 'Photo gallery',
    heroHeadline: 'Inside Alqaser Educational Space',
    heroSubtitle:
      'A visual record from Alqaser’s published materials, documenting the space, study, workshops, team, and collaboration.',
    filterAll: 'All',
    catSpace: 'Space',
    catStudy: 'Study',
    catTraining: 'Training',
    catTeam: 'Team',
    catPartnerships: 'Partnerships',
    emptyTitle: 'Moments from inside Alqaser',
    emptyBody:
      'Moments from inside the space.',
    openLightboxAria: 'View full image: {alt}',
    lightboxClose: 'Close viewer',
    lightboxPrev: 'Previous image',
    lightboxNext: 'Next image',
    lightboxCounter: 'Image {current} of {total}',
  },
  join: {
    metaTitle: 'Apply or Request a Partnership',
    metaDescription:
      'Submit a student application or institutional partnership request to Alqaser Educational Space. All applications undergo administrative review.',
    eyebrow: 'Applications',
    heroHeadline: 'Your next milestone starts here',
    heroSubtitle:
      'Submit a student registration request or an institutional partnership inquiry using the unified form below.',
    ruleTitle: 'Important admission rule',
    ruleBody:
      'Submitting this request does not mean final acceptance. Every request is reviewed by the Alqaser team, and no student account is created prior to administrative approval.',
    typeLabel: 'Request type',
    typeStudent: 'Student registration request',
    typeStudentHint: 'For students interested in programs or study space access.',
    typePartner: 'Partnership request',
    typePartnerHint: 'For institutions, organizations, or community initiatives.',
    programLabel: 'Related program (optional)',
    fullNameLabel: 'Full name',
    fullNamePlaceholder: 'Enter your full name',
    fullNameHint: 'Between 3 and 80 characters.',
    phoneLabel: 'Phone number',
    phonePlaceholder: '+970590000000',
    phoneHint: '9 to 15 digits, optionally prefixed with +.',
    detailsLabel: 'Request details',
    detailsStudentPlaceholder: 'Share your major, program interest, or request details',
    detailsPartnerPlaceholder: 'Share your organization name and proposed collaboration',
    detailsHint: 'Maximum 600 characters.',
    charCount: '{count} / 600 characters',
    privacyLabel:
      'I understand that submitting this request does not constitute final acceptance, and I agree to its review under the draft privacy notice.',
    privacyLinkText: 'Read draft privacy information',
    submitButton: 'Submit request',
    submittingButton: 'Submitting request…',
    apiUnconfiguredTitle: 'Apply via WhatsApp',
    apiUnconfiguredBody:
      'Submitting opens WhatsApp with a prepared message containing your details. We only receive it after you press Send in WhatsApp.',
    apiDevMockTitle: 'Development mock adapter active (Dev Mock only)',
    apiDevMockBody:
      'Submissions in this development mode are not persisted to any live database. This mode is disabled automatically in production.',
    successTitle: 'Your request has been received',
    successDevMockTitle: 'Simulated submission complete (dev mock only)',
    successBody:
      'Your reference number is {ref}. Current status: PENDING. Submitting this request does not guarantee acceptance; the Alqaser team will review it and follow up.',
    successMockWarning:
      'Notice: This receipt was generated by the development mock adapter and was not sent to a live server.',
    submitAnother: 'Submit another request',
    errors: {
      fullNameRequired: 'Full name is required.',
      fullNameShort: 'Full name must be at least 3 characters.',
      fullNameLong: 'Full name must not exceed 80 characters.',
      phoneRequired: 'Phone number is required.',
      phoneInvalid: 'Enter a valid phone number with 9 to 15 digits (optional leading +).',
      detailsTooLong: 'Details must not exceed 600 characters.',
      privacyRequired: 'Please confirm the acknowledgement before submitting.',
      endpointUnavailable:
        'Unable to submit because the backend endpoint (POST /api/v1/public/registration-requests) is not connected yet. Your request was not saved.',
      networkError: 'Unable to reach the server. Check your connection and try again.',
      timeout: 'The request timed out. Please try again.',
      rateLimited: 'Too many attempts right now. Please wait a moment and try again.',
      generic: 'Could not submit your request. Please review your details and try again.',
    },
  },
  contact: {
    metaTitle: 'Contact Us',
    metaDescription:
      'Contact details, location context, and communication channels for Alqaser Educational Space.',
    eyebrow: 'Contact',
    heroHeadline: 'We would be glad to hear from you',
    heroSubtitle:
      'Use confirmed communication channels or send a structured student or partnership request.',
    contextCardTitle: 'Location',
    contextCardValue: 'Gaza, Palestine',
    pendingTitle: 'Published contact channels',
    pendingBody:
      'Please contact us to confirm opening hours before visiting.',
    mapNoteTitle: 'Map note',
    mapNoteBody:
      'No embedded map is shown yet to avoid displaying an inaccurate pin before official coordinates are confirmed.',
    ctaTitle: 'Looking to join a program or explore a partnership?',
    ctaBody:
      'Use our applications page for a structured intake reviewed directly by the Alqaser team.',
  },
  privacy: {
    metaTitle: 'Privacy information',
    metaDescription:
      'General privacy information for the Alqaser Educational Space website.',
    eyebrow: 'Governance & privacy',
    heroHeadline: 'Privacy & data protection information',
    draftBannerTitle: 'Structured draft — not yet legally approved',
    draftBannerBody:
      'This page does not represent a final legal commitment or approved privacy policy. It provides a transparent structural draft awaiting management sign-off (Open Decision D-11).',
    lastReviewLabel: 'Last updated',
    draftStatusLabel: 'In preparation',
  },
  notFound: {
    metaTitle: 'Page not found',
    code: '404',
    title: 'We could not find that page',
    body: 'The link may have moved or is no longer available. Return home or browse programs.',
  },
  errorPage: {
    title: 'Something unexpected happened',
    body: 'This page could not load right now. Try again or return to the homepage.',
    retry: 'Try again',
  },
};
