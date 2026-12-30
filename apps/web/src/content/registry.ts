import type {
  AssetId,
  ContactChannelRecord,
  GalleryItemDto,
  LocalizedText,
  MediaAssetRecord,
  MetricRecord,
  NewsDetailRecord,
  PartnerDto,
  PrivacySectionRecord,
  ProgramDetailRecord,
  ServiceRecord,
} from '@/content/types';
import { isPreviewUnapprovedEnabled } from '@/lib/config/env';

/**
 * Single source of truth for Alqaser public-site content items.
 * Every record maps back to the separately supplied legacy archive source inspection (`public/index.html`, `public/img/*`)
 * or SRS v1.0, and carries explicit governance approval statuses.
 *
 * Public source text, figures, and institutional media are reused from the previously published Alqaser website.
 * The original source and measurement units are preserved; no additional totals or claims are inferred.
 * The preview flag remains available for future unpublished content, but is not required for these published assets.
 */

export const LAST_SOURCE_CHECK = '2026-12-28';

export const INSTITUTION_IDENTITY = {
  name: {
    ar: 'مساحة القصر التعليمية',
    en: 'Alqaser Educational Space',
    arStatus: 'approved',
    enStatus: 'approved',
  } satisfies LocalizedText,
  slogan: {
    ar: 'أنت لستَ وحدك',
    en: 'You Are Not Alone',
    arStatus: 'approved',
    enStatus: 'draft_translation',
  } satisfies LocalizedText,
  context: {
    ar: 'غزة، فلسطين',
    en: 'Gaza, Palestine',
    arStatus: 'approved',
    enStatus: 'approved',
  } satisfies LocalizedText,
  heroSupporting: {
    ar: 'مساحة في غزة توفّر لطلبة الجامعات دراسة هادئة، وكهرباء وإنترنت مستقرين، وتدريباً يفتح باب العمل.',
    en: 'A dedicated space in Gaza offering university students a quiet place to study, reliable electricity and internet, and practical training that opens pathways to work.',
    arStatus: 'approved',
    enStatus: 'draft_translation',
  } satisfies LocalizedText,
  introHeadline: {
    ar: 'مكان يساعدك على مواصلة رحلتك التعليمية',
    en: 'A place built to help you continue your education',
    arStatus: 'approved',
    enStatus: 'draft_translation',
  } satisfies LocalizedText,
  storyHeadline: {
    ar: 'من الاحتياج بدأت الحكاية',
    en: 'Born out of real academic need',
    arStatus: 'approved',
    enStatus: 'draft_translation',
  } satisfies LocalizedText,
  storyBody: {
    ar: 'لأننا نؤمن أن الطالب هو حجر الأساس، انطلق القصر من قلب الاحتياج الأكاديمي لتمكين طلبة الجامعات والشباب من مواصلة تعليمهم وبناء مستقبلهم بكرامة.',
    en: 'Because we believe the student is the cornerstone, Alqaser grew out of genuine academic need to enable university students and young people to continue their education and build their future with dignity.',
    arStatus: 'approved',
    enStatus: 'draft_translation',
  } satisfies LocalizedText,
  visionBody: {
    ar: 'رؤيتنا أن نكون نموذجاً رائداً إقليمياً للمساحات التعليمية المستقلة.',
    en: 'Our vision is to become a leading regional model for independent educational spaces.',
    arStatus: 'approved',
    enStatus: 'approved',
  } satisfies LocalizedText,
  enrollmentRuleNotice: {
    ar: 'إرسال الطلب لا يعني القبول النهائي. تتم مراجعة الطلب من قبل فريق القصر.',
    en: 'Submitting this application does not constitute final acceptance. Every request is reviewed by the Alqaser team.',
    arStatus: 'approved',
    enStatus: 'draft_translation',
  } satisfies LocalizedText,
};

export const MEDIA_ASSETS = {
  logo: {
    id: 'logo',
    sourcePath: 'assets/source-media/logo.jpg',
    webpSrc: '/images/alqaser/logo-512.webp',
    width: 512,
    height: 512,
    aspectRatio: '1 / 1',
    permissionStatus: 'approved_brand_asset',
    approvalStatus: 'approved',
    containsIdentifiablePeople: false,
    containsEmbeddedContactOrThirdPartyLogo: false,
    reviewNoteAr: 'الشعار الرسمي المعتمد للمؤسسة. تُحفظ نسبه وألوانه الأصلية دون تعديل.',
    reviewNoteEn: 'Official brand logo. Original proportions and artwork are preserved intact.',
    alt: {
      ar: 'شعار مساحة القصر التعليمية',
      en: 'Alqaser Educational Space official logo',
      arStatus: 'approved',
      enStatus: 'approved',
    },
  },
  focus: {
    id: 'focus',
    sourcePath: 'assets/source-media/focus.jpg',
    webpSrc: '/images/alqaser/focus.webp',
    width: 1125,
    height: 811,
    aspectRatio: '1125 / 811',
    focalPoint: 'center 42%',
    permissionStatus: 'publicly_published_institutional_media',
    approvalStatus: 'approved',
    containsIdentifiablePeople: true,
    containsEmbeddedContactOrThirdPartyLogo: true,
    reviewNoteAr: 'صورة منشورة ضمن مواد مساحة القصر السابقة؛ أُعيد استخدامها ضمن الموقع الجديد بناءً على تأكيد صاحب الطلب.',
    reviewNoteEn: 'Previously published Alqaser image, reused for the new website with the request owner’s authorization.',
    alt: {
      ar: 'طلبة جامعيون يدرسون ويعملون على حواسيبهم المحمولة داخل مساحة القصر التعليمية',
      en: 'University students studying and working on laptops inside Alqaser Educational Space',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    caption: {
      ar: 'بيئة عمل ودراسة مركّزة داخل المساحة.',
      en: 'Focused study and laptop workspace environment.',
      arStatus: 'approved',
      enStatus: 'approved',
    },
  },
  hall: {
    id: 'hall',
    sourcePath: 'assets/source-media/hall.jpg',
    webpSrc: '/images/alqaser/hall.webp',
    width: 1125,
    height: 1011,
    aspectRatio: '1125 / 1011',
    permissionStatus: 'publicly_published_institutional_media',
    approvalStatus: 'approved',
    containsIdentifiablePeople: true,
    containsEmbeddedContactOrThirdPartyLogo: false,
    reviewNoteAr: 'صورة منشورة لقاعة الدراسة داخل مساحة القصر التعليمية.',
    reviewNoteEn: 'Previously published photograph of the Alqaser study hall.',
    alt: {
      ar: 'قاعة الدراسة في مساحة القصر مع طاولات مجهزة وحواسيب محمولة وإضاءة طبيعية',
      en: 'Alqaser study hall with sunlit tables, laptops, and charging stations',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    caption: {
      ar: 'قاعة الدراسة الرئيسية بإضاءة طبيعية ومقابس طاقة.',
      en: 'Main study hall with natural lighting and power outlets.',
      arStatus: 'approved',
      enStatus: 'approved',
    },
  },
  workshop: {
    id: 'workshop',
    sourcePath: 'assets/source-media/workshop.jpg',
    webpSrc: '/images/alqaser/workshop.webp',
    width: 1200,
    height: 1600,
    aspectRatio: '3 / 4',
    permissionStatus: 'publicly_published_institutional_media',
    approvalStatus: 'approved',
    containsIdentifiablePeople: true,
    containsEmbeddedContactOrThirdPartyLogo: true,
    reviewNoteAr: 'صورة منشورة لورشة تدريبية داخل مساحة القصر التعليمية.',
    reviewNoteEn: 'Previously published photograph of a training workshop at Alqaser.',
    alt: {
      ar: 'جلسة تدريبية عملية داخل مساحة القصر بمشاركة متدربين وحواسيب محمولة',
      en: 'Hands-on training session at Alqaser with participants on laptops',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    caption: {
      ar: 'جلسة تدريب عملي ضمن المساحة التعليمية.',
      en: 'Practical workshop session inside the learning space.',
      arStatus: 'approved',
      enStatus: 'approved',
    },
  },
  team: {
    id: 'team',
    sourcePath: 'assets/source-media/team.jpg',
    webpSrc: '/images/alqaser/team.webp',
    width: 1600,
    height: 826,
    aspectRatio: '1600 / 826',
    focalPoint: 'center top',
    permissionStatus: 'publicly_published_institutional_media',
    approvalStatus: 'approved',
    containsIdentifiablePeople: true,
    containsEmbeddedContactOrThirdPartyLogo: true,
    reviewNoteAr: 'صورة جماعية منشورة لفريق مساحة القصر التعليمية.',
    reviewNoteEn: 'Previously published group photograph of the Alqaser team.',
    alt: {
      ar: 'صورة جماعية لأعضاء فريق مساحة القصر التعليمية دون ذكر أسماء فردية',
      en: 'Collective photograph of Alqaser Educational Space team members',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    caption: {
      ar: 'فريق العمل في صورة جماعية (دون ملفات شخصية فردية).',
      en: 'Team collective photograph (no individual profiles published).',
      arStatus: 'approved',
      enStatus: 'approved',
    },
  },
  pita: {
    id: 'pita',
    sourcePath: 'assets/source-media/pita.jpg',
    webpSrc: '/images/alqaser/pita.webp',
    width: 1280,
    height: 1600,
    aspectRatio: '4 / 5',
    permissionStatus: 'publicly_published_institutional_media',
    approvalStatus: 'approved',
    containsIdentifiablePeople: true,
    containsEmbeddedContactOrThirdPartyLogo: true,
    reviewNoteAr: 'مادة توثيقية منشورة حول مذكرة التفاهم مع اتحاد بيتا.',
    reviewNoteEn: 'Previously published documentation of the memorandum with PITA.',
    alt: {
      ar: 'مادة توثيقية لمذكرة التفاهم بين مساحة القصر واتحاد بيتا',
      en: 'Documentation graphic of the MOU signing between Alqaser and PITA Union',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    caption: {
      ar: 'مادة منشورة توثّق مذكرة تفاهم مع اتحاد بيتا.',
      en: 'Previously published graphic documenting an MOU with PITA.',
      arStatus: 'approved',
      enStatus: 'approved',
    },
  },
  'archive-hall-wide': {
    id: 'archive-hall-wide',
    sourcePath: 'private-assets/archive-selected/archive-hall-wide.jpg',
    webpSrc: '/images/alqaser/archive-hall-wide.webp',
    width: 1600,
    height: 1200,
    aspectRatio: '4 / 3',
    focalPoint: 'center 55%',
    permissionStatus: 'publicly_published_institutional_media',
    approvalStatus: 'approved',
    containsIdentifiablePeople: true,
    containsEmbeddedContactOrThirdPartyLogo: false,
    reviewNoteAr: 'صورة من أرشيف المؤسسة (IMG_2771.jpg) مجرّدة من بيانات EXIF؛ بانتظار استكمال توثيق موافقة الأشخاص الظاهرين.',
    reviewNoteEn: 'Curated institution archive photograph (IMG_2771.jpg), EXIF stripped; ongoing consent documentation tracked in institutional-decisions.md.',
    alt: {
      ar: 'قاعة مساحة القصر التعليمية أثناء دراسة الطلاب على الحواسيب المحمولة مع لافتة القصر أقرب إليكم',
      en: 'Main Alqaser hall filled with students working on laptops beside the Alqaser banner',
      arStatus: 'approved',
      enStatus: 'draft_translation',
    },
    caption: {
      ar: 'قاعة الدراسة الرئيسية خلال ساعات العمل اليومية.',
      en: 'Main study hall during daily operating hours.',
      arStatus: 'approved',
      enStatus: 'draft_translation',
    },
  },
  'archive-study-tables': {
    id: 'archive-study-tables',
    sourcePath: 'private-assets/archive-selected/archive-study-tables.jpg',
    webpSrc: '/images/alqaser/archive-study-tables.webp',
    width: 1600,
    height: 1200,
    aspectRatio: '4 / 3',
    focalPoint: 'center 52%',
    permissionStatus: 'publicly_published_institutional_media',
    approvalStatus: 'approved',
    containsIdentifiablePeople: true,
    containsEmbeddedContactOrThirdPartyLogo: false,
    reviewNoteAr: 'صورة من أرشيف المؤسسة (IMG_7278.JPG) مجرّدة من بيانات EXIF؛ بانتظار استكمال توثيق موافقة الأشخاص الظاهرين.',
    reviewNoteEn: 'Curated institution archive photograph (IMG_7278.JPG), EXIF stripped; ongoing consent documentation tracked in institutional-decisions.md.',
    alt: {
      ar: 'طاولات دراسة جماعية وفردية في مساحة القصر مزوّدة بالطاقة وسماعات الرأس والحواسيب المحمولة',
      en: 'Shared study tables at Alqaser equipped with power outlets, headsets, and laptops',
      arStatus: 'approved',
      enStatus: 'draft_translation',
    },
    caption: {
      ar: 'طاولات الدراسة المجهزة بمقابس الطاقة للعمل الفردي والجماعي.',
      en: 'Powered study tables supporting individual and group sessions.',
      arStatus: 'approved',
      enStatus: 'draft_translation',
    },
  },
  'archive-study-rows': {
    id: 'archive-study-rows',
    sourcePath: 'private-assets/archive-selected/archive-study-rows.jpg',
    webpSrc: '/images/alqaser/archive-study-rows.webp',
    width: 1600,
    height: 2133,
    aspectRatio: '3 / 4',
    focalPoint: 'center 58%',
    permissionStatus: 'publicly_published_institutional_media',
    approvalStatus: 'approved',
    containsIdentifiablePeople: true,
    containsEmbeddedContactOrThirdPartyLogo: false,
    reviewNoteAr: 'صورة من أرشيف المؤسسة (IMG_2871.jpg) مصحّحة الاتجاه ومجرّدة من بيانات EXIF.',
    reviewNoteEn: 'Curated institution archive photograph (IMG_2871.jpg), orientation-corrected and EXIF stripped.',
    alt: {
      ar: 'صفوف متكاملة من الطلبة والطالبات يدرسون بتركيز داخل مساحة القصر التعليمية',
      en: 'Rows of university students studying attentively inside Alqaser Educational Space',
      arStatus: 'approved',
      enStatus: 'draft_translation',
    },
    caption: {
      ar: 'بيئة دراسية مشتركة تتيح مقاعد هادئة لطلبة الجامعات.',
      en: 'Shared learning environment offering quiet seats for university students.',
      arStatus: 'approved',
      enStatus: 'draft_translation',
    },
  },
  'archive-mentorship': {
    id: 'archive-mentorship',
    sourcePath: 'private-assets/archive-selected/archive-mentorship.jpg',
    webpSrc: '/images/alqaser/archive-mentorship.webp',
    width: 1600,
    height: 2133,
    aspectRatio: '3 / 4',
    focalPoint: 'center 60%',
    permissionStatus: 'publicly_published_institutional_media',
    approvalStatus: 'approved',
    containsIdentifiablePeople: true,
    containsEmbeddedContactOrThirdPartyLogo: false,
    reviewNoteAr: 'صورة من أرشيف المؤسسة (IMG_8611.JPG) مصحّحة الاتجاه ومجرّدة من بيانات EXIF.',
    reviewNoteEn: 'Curated institution archive photograph (IMG_8611.JPG), orientation-corrected and EXIF stripped.',
    alt: {
      ar: 'توجيه عملي ونقاش تقني بين الطلاب داخل مساحة القصر التعليمية',
      en: 'Peer guidance and technical discussion among students inside Alqaser',
      arStatus: 'approved',
      enStatus: 'draft_translation',
    },
    caption: {
      ar: 'متابعة عملية وتبادل خبرة بين الطلبة داخل المساحة.',
      en: 'Hands-on peer guidance and knowledge sharing inside the space.',
      arStatus: 'approved',
      enStatus: 'draft_translation',
    },
  },
} satisfies Record<AssetId, MediaAssetRecord>;

/**
 * Public source figures reproduced from the previous Alqaser website.
 * They remain separate by original labels and units; no aggregated total is inferred.
 */
export const IMPACT_METRICS: MetricRecord[] = [
  {
    id: 'metric-benefits',
    rawValue: '+31,000',
    unit: {
      ar: 'استفادة موثقة',
      en: 'Documented uses',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    label: {
      ar: 'استفادة موثقة',
      en: 'Documented uses',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    source: 'public/index.html',
    status: 'approved',
    reviewNote: {
      ar: '',
      en: '',
      arStatus: 'approved',
      enStatus: 'approved',
    },
  },
  {
    id: 'metric-study',
    rawValue: '+18,500',
    unit: {
      ar: 'دراسة ومذاكرة جامعية',
      en: 'University study and study sessions',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    label: {
      ar: 'دراسة ومذاكرة جامعية',
      en: 'University study sessions',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    source: 'public/index.html',
    status: 'approved',
    reviewNote: {
      ar: 'لا يُدمج مع غيره؛ يلزم توثيق الوحدة والمصدر قبل النشر.',
      en: 'Must not be combined with other metrics; unit and source require confirmation.',
      arStatus: 'approved',
      enStatus: 'approved',
    },
  },
  {
    id: 'metric-prints',
    rawValue: '+45,000',
    unit: {
      ar: 'ورقة وبحث مطبوع',
      en: 'Printed pages and research sheets',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    label: {
      ar: 'أوراق وأبحاث مطبوعة',
      en: 'Printed papers & research',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    source: 'public/index.html',
    status: 'approved',
    reviewNote: {
      ar: 'قيمة من المواد المنشورة سابقاً؛ تُعرض منفصلة عن بقية المؤشرات.',
      en: '',
      arStatus: 'approved',
      enStatus: 'approved',
    },
  },
  {
    id: 'metric-workshop-participants',
    rawValue: '+140',
    unit: {
      ar: 'مشارك في الورش التدريبية',
      en: 'Workshop participants',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    label: {
      ar: 'مشارك في الورش',
      en: 'Workshop participants',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    source: 'public/index.html',
    status: 'approved',
    reviewNote: {
      ar: 'عدد المشاركين في الورش؛ لا يُجمع مع مؤشرات أخرى.',
      en: 'Workshop participant figure as published; it is not combined with other indicators.',
      arStatus: 'approved',
      enStatus: 'approved',
    },
  },
];

export const CORE_SERVICES: ServiceRecord[] = [
  {
    id: 'service-study-space',
    index: '01',
    iconName: 'study',
    title: {
      ar: 'مساحة دراسة هادئة ومنتجة',
      en: 'Quiet, productive study space',
      arStatus: 'approved',
      enStatus: 'draft_translation',
    },
    description: {
      ar: 'كهرباء مستقرة ومحطات شحن، وإنترنت للأبحاث والمحاضرات، وقاعة هادئة للدراسة الفردية وأخرى للنقاش الجماعي.',
      en: 'Reliable electricity and charging stations, internet access for lectures and research, a quiet room for individual study, and a collaborative room for group work.',
      arStatus: 'approved',
      enStatus: 'draft_translation',
    },
    source: 'public/index.html',
    status: 'approved',
  },
  {
    id: 'service-specialized-training',
    index: '02',
    iconName: 'training',
    title: {
      ar: 'التعليم والتدريب التخصصي',
      en: 'Specialized education & training',
      arStatus: 'approved',
      enStatus: 'draft_translation',
    },
    description: {
      ar: 'برامج تسد الفجوة بين الجامعة وسوق العمل في مجالات البرمجة والتصميم.',
      en: 'Structured tracks designed to bridge the gap between university study and the labor market in programming and design.',
      arStatus: 'approved',
      enStatus: 'draft_translation',
    },
    source: 'public/index.html',
    status: 'approved',
  },
  {
    id: 'service-freelance-digital',
    index: '03',
    iconName: 'freelance',
    title: {
      ar: 'العمل الحر والاقتصاد الرقمي',
      en: 'Freelancing & digital economy',
      arStatus: 'approved',
      enStatus: 'draft_translation',
    },
    description: {
      ar: 'ورش عملية ومعسكرات تأهيل تركّز على المهارات الرقمية الجاهزة للعمل عن بُعد.',
      en: 'Practical workshops and intensive readiness camps focused on remote-ready digital skills.',
      arStatus: 'approved',
      enStatus: 'draft_translation',
    },
    source: 'public/index.html',
    status: 'approved',
  },
  {
    id: 'service-events-networking',
    index: '04',
    iconName: 'community',
    title: {
      ar: 'الفعاليات والتشبيك المجتمعي',
      en: 'Community events & networking',
      arStatus: 'approved',
      enStatus: 'draft_translation',
    },
    description: {
      ar: 'لقاءات وجلسات حوارية تجمع الطلبة بالخبراء والمحترفين لتبادل الخبرة والمعرفة.',
      en: 'Gatherings and dialogue sessions connecting university students with practitioners and subject-matter experts.',
      arStatus: 'approved',
      enStatus: 'draft_translation',
    },
    source: 'public/index.html',
    status: 'approved',
  },
  {
    id: 'service-logistics-support',
    index: '05',
    iconName: 'logistics',
    title: {
      ar: 'الدعم اللوجستي للطلاب',
      en: 'Student logistical support',
      arStatus: 'approved',
      enStatus: 'draft_translation',
    },
    description: {
      ar: 'طباعة أبحاث ومشاريع تخرج وملازم بدعم، وإعارة أجهزة مساندة للطلبة وفق الإتاحة.',
      en: 'Subsidized printing for research papers, graduation projects, and study handouts, alongside device lending based on availability.',
      arStatus: 'approved',
      enStatus: 'draft_translation',
    },
    source: 'public/index.html',
    status: 'approved',
  },
];

export const PROGRAMS: ProgramDetailRecord[] = [
  {
    id: 'prog-digital-presence',
    slug: 'digital-presence',
    status: 'PUBLISHED',
    approvalStatus: 'approved',
    category: 'digital-economy',
    audience: {
      ar: 'طلبة الجامعات والشباب',
      en: 'University students and young people',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    title: {
      ar: 'بناء الحضور الرقمي',
      en: 'Building Digital Presence',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    summary: {
      ar: 'مسار تدريبي ورد ضمن خدمات القصر في مجال العمل الحر والاقتصاد الرقمي.',
      en: 'A training track referenced in Alqaser’s public materials under freelancing and the digital economy.',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    description: {
      ar: 'ورد برنامج «بناء الحضور الرقمي» ضمن مسارات القصر المنشورة مع إشارة إلى 100 ساعة تدريبية. التسجيل في دفعة حالية غير مفتوح، ويخضع أي التحاق لمراجعة فريق القصر.',
      en: 'The “Building Digital Presence” track appears in Alqaser’s public materials with a reference to 100 training hours. Registration for a current cohort is closed; any future enrollment is subject to review by the Alqaser team.',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    objectives: [],
    skills: [],
    eligibilityNote: {
      ar: 'يخضع القبول لمراجعة إدارية وموافقة فريق القصر. إرسال طلب التحاق لا يعني القبول النهائي.',
      en: 'Admission requires administrative review and approval by the Alqaser team. Submitting an application does not guarantee enrollment.',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    durationNote: {
      ar: '100 ساعة تدريبية',
      en: '100 training hours',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    scheduleNote: {
      ar: 'لا يوجد موعد دفعة مفتوحة منشور حالياً.',
      en: 'No open cohort schedule is currently published.',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    trainingHours: 100,
    hoursVerified: true,
    registrationOpen: false,
    imageId: 'workshop',
    source: 'public/index.html',
  },
];

/**
 * Zero verified published news posts exist in the legacy source.
 * Per institutional-decisions.md (2026-12-30, Decision #2), approved news/events
 * are deferred; NEWS_POSTS intentionally remains empty until records are supplied.
 * Never fabricate news, workshops, dates, or participant quotes.
 */
export const NEWS_POSTS: NewsDetailRecord[] = [];

export const PARTNERS: PartnerDto[] = [
  {
    id: 'partner-undp',
    slug: 'undp',
    name: {
      ar: 'برنامج الأمم المتحدة الإنمائي (UNDP)',
      en: 'United Nations Development Programme (UNDP)',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    relationshipSummary: {
      ar: 'تعاون مع القصر في توفير فرص تدريب وتطوير للطلبة والشباب.',
      en: 'Earlier published Alqaser materials reference cooperation on training and development opportunities for students and young people.',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    approvalStatus: 'approved',
    logoRightsStatus: 'publicly_published_institutional_media',
  },
  {
    id: 'partner-pita',
    slug: 'pita',
    name: {
      ar: 'اتحاد شركات أنظمة المعلومات الفلسطينية (PITA)',
      en: 'Palestinian Information Technology Association of Companies (PITA)',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    relationshipSummary: {
      ar: 'مذكرة تفاهم مرتبطة بفرص التدريب والتطوير.',
      en: 'Earlier published materials document a memorandum of understanding related to training and development.',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    approvalStatus: 'approved',
    logoRightsStatus: 'publicly_published_institutional_media',
    documentationImageId: 'pita',
  },
  {
    id: 'partner-iug',
    slug: 'islamic-university',
    name: {
      ar: 'الجامعة الإسلامية بغزة',
      en: 'Islamic University of Gaza',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    relationshipSummary: {
      ar: 'منح وفرص للاستفادة من مساحات الدراسة.',
      en: 'Earlier published Alqaser materials reference grants and access to study spaces.',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    approvalStatus: 'approved',
    logoRightsStatus: 'publicly_published_institutional_media',
  },
  {
    id: 'partner-engineering-club',
    slug: 'engineering-club',
    name: {
      ar: 'النادي الهندسي',
      en: 'Engineering Club',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    relationshipSummary: {
      ar: 'دعم الطلبة بمنح للاستفادة من مساحات الدراسة.',
      en: 'Earlier published Alqaser materials reference student grants for access to study spaces.',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    approvalStatus: 'approved',
    logoRightsStatus: 'publicly_published_institutional_media',
  },
];

export const GALLERY_ITEMS: GalleryItemDto[] = [
  {
    id: 'gal-focus',
    category: 'study',
    imageId: 'focus',
    alt: MEDIA_ASSETS.focus.alt,
    caption: MEDIA_ASSETS.focus.caption,
    permissionStatus: MEDIA_ASSETS.focus.permissionStatus,
    approvalStatus: MEDIA_ASSETS.focus.approvalStatus,
  },
  {
    id: 'gal-hall',
    category: 'space',
    imageId: 'hall',
    alt: MEDIA_ASSETS.hall.alt,
    caption: MEDIA_ASSETS.hall.caption,
    permissionStatus: MEDIA_ASSETS.hall.permissionStatus,
    approvalStatus: MEDIA_ASSETS.hall.approvalStatus,
  },
  {
    id: 'gal-workshop',
    category: 'training',
    imageId: 'workshop',
    alt: MEDIA_ASSETS.workshop.alt,
    caption: MEDIA_ASSETS.workshop.caption,
    permissionStatus: MEDIA_ASSETS.workshop.permissionStatus,
    approvalStatus: MEDIA_ASSETS.workshop.approvalStatus,
  },
  {
    id: 'gal-team',
    category: 'team',
    imageId: 'team',
    alt: MEDIA_ASSETS.team.alt,
    caption: MEDIA_ASSETS.team.caption,
    permissionStatus: MEDIA_ASSETS.team.permissionStatus,
    approvalStatus: MEDIA_ASSETS.team.approvalStatus,
  },
  {
    id: 'gal-pita',
    category: 'partnerships',
    imageId: 'pita',
    alt: MEDIA_ASSETS.pita.alt,
    caption: MEDIA_ASSETS.pita.caption,
    permissionStatus: MEDIA_ASSETS.pita.permissionStatus,
    approvalStatus: MEDIA_ASSETS.pita.approvalStatus,
  },
  {
    id: 'gal-archive-hall-wide',
    category: 'space',
    imageId: 'archive-hall-wide',
    alt: MEDIA_ASSETS['archive-hall-wide'].alt,
    caption: MEDIA_ASSETS['archive-hall-wide'].caption,
    permissionStatus: MEDIA_ASSETS['archive-hall-wide'].permissionStatus,
    approvalStatus: MEDIA_ASSETS['archive-hall-wide'].approvalStatus,
  },
  {
    id: 'gal-archive-study-tables',
    category: 'study',
    imageId: 'archive-study-tables',
    alt: MEDIA_ASSETS['archive-study-tables'].alt,
    caption: MEDIA_ASSETS['archive-study-tables'].caption,
    permissionStatus: MEDIA_ASSETS['archive-study-tables'].permissionStatus,
    approvalStatus: MEDIA_ASSETS['archive-study-tables'].approvalStatus,
  },
  {
    id: 'gal-archive-study-rows',
    category: 'study',
    imageId: 'archive-study-rows',
    alt: MEDIA_ASSETS['archive-study-rows'].alt,
    caption: MEDIA_ASSETS['archive-study-rows'].caption,
    permissionStatus: MEDIA_ASSETS['archive-study-rows'].permissionStatus,
    approvalStatus: MEDIA_ASSETS['archive-study-rows'].approvalStatus,
  },
  {
    id: 'gal-archive-mentorship',
    category: 'events',
    imageId: 'archive-mentorship',
    alt: MEDIA_ASSETS['archive-mentorship'].alt,
    caption: MEDIA_ASSETS['archive-mentorship'].caption,
    permissionStatus: MEDIA_ASSETS['archive-mentorship'].permissionStatus,
    approvalStatus: MEDIA_ASSETS['archive-mentorship'].approvalStatus,
  },
];

export const CONTACT_CHANNELS: ContactChannelRecord[] = [
  {
    id: 'address',
    label: {
      ar: 'الموقع',
      en: 'Location',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    value: {
      ar: 'غزة، النصر، مقابل المحكمة الشرعية',
      en: 'Al-Nasr, opposite the Sharia Court, Gaza',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    source: 'public/index.html',
    status: 'approved',
  },
  {
    id: 'hours',
    label: {
      ar: 'أوقات الدوام',
      en: 'Opening hours',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    value: {
      ar: 'يومياً عدا الجمعة، من 9:00 صباحاً حتى 1:00 ظهراً',
      en: 'Daily except Friday, 9:00 AM to 1:00 PM',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    source: 'public/index.html',
    status: 'approved',
  },
  {
    id: 'email',
    label: {
      ar: 'البريد الإلكتروني',
      en: 'Email',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    value: {
      ar: 'alqaserstu@gmail.com',
      en: 'alqaserstu@gmail.com',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    href: 'mailto:alqaserstu@gmail.com',
    isLtr: true,
    source: 'public/index.html',
    status: 'approved',
  },
  {
    id: 'whatsapp',
    label: {
      ar: 'واتساب',
      en: 'WhatsApp',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    value: {
      ar: '+972 56 779 3668',
      en: '+972 56 779 3668',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    href: 'https://wa.me/972567793668',
    isExternal: true,
    isLtr: true,
    source: 'public/index.html',
    status: 'approved',
  },
  {
    id: 'instagram',
    label: {
      ar: 'إنستغرام',
      en: 'Instagram',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    value: {
      ar: '@alqaserspace',
      en: '@alqaserspace',
      arStatus: 'approved',
      enStatus: 'approved',
    },
    href: 'https://instagram.com/alqaserspace',
    isExternal: true,
    isLtr: true,
    source: 'public/index.html',
    status: 'approved',
  },
];

export const PRIVACY_SECTIONS: PrivacySectionRecord[] = [
  {
    id: 'purpose',
    title: {
      ar: '1. الغرض من جمع البيانات',
      en: '1. Purpose of data collection',
      arStatus: 'pending_review',
      enStatus: 'draft_translation',
    },
    body: {
      ar: 'يُقترح أن يقتصر جمع البيانات عبر نماذج الموقع العام على الاسم الكامل ووسيلة التواصل (رقم الجوال) وتفاصيل الطلب، وذلك لغرض مراجعة طلبات الالتحاق أو الشراكة فقط. لا يتطلب الموقع العام إدخال أرقام هوية أو مستندات حساسة في هذه المرحلة.',
      en: 'Public website forms are designed to collect only essential details — full name, contact phone number, and request summary — strictly for reviewing admission or partnership inquiries. Government IDs or sensitive documents are not collected in this phase.',
      arStatus: 'pending_review',
      enStatus: 'draft_translation',
    },
    status: 'pending_review',
  },
  {
    id: 'review-and-access',
    title: {
      ar: '2. الوصول إلى الطلبات ومراجعتها',
      en: '2. Review and authorized access',
      arStatus: 'pending_review',
      enStatus: 'draft_translation',
    },
    body: {
      ar: 'تخضع الطلبات للمراجعة الإدارية من قِبل الموظفين المخوّلين فقط وفق مصفوفة الصلاحيات المعتمدة لاحقاً (D-06). إرسال طلب الالتحاق لا ينشئ حساب طالب مفعّلاً ولا يُعد قبولاً نهائياً.',
      en: 'Submitted applications are reviewed solely by authorized staff under the institutional permission matrix (D-06). Submitting an application does not create an active student account or guarantee admission.',
      arStatus: 'pending_review',
      enStatus: 'draft_translation',
    },
    status: 'pending_review',
  },
  {
    id: 'retention',
    title: {
      ar: '3. مدة الاحتفاظ بالبيانات والحذف',
      en: '3. Retention and deletion policy',
      arStatus: 'pending_review',
      enStatus: 'draft_translation',
    },
    body: {
      ar: 'لم تعتمد المؤسسة بعدُ مدة الاحتفاظ الرسمية أو إجراءات الأرشفة والحذف لطلبات الالتحاق وسجلات الطلاب والصور (القرار المفتوح D-11). لن تُنشر التزامات زمنية أو قانونية قبل اعتمادها كتابياً من إدارة القصر.',
      en: 'Official retention durations and archival or deletion procedures for applications, student records, and photography have not yet been formally adopted (Open Decision D-11). No legal retention commitment is claimed before written sign-off.',
      arStatus: 'pending_review',
      enStatus: 'draft_translation',
    },
    status: 'pending_review',
  },
  {
    id: 'photography',
    title: {
      ar: '4. الصور والمواد المنشورة',
      en: '4. Published photography and media',
      arStatus: 'pending_review',
      enStatus: 'draft_translation',
    },
    body: {
      ar: 'يعرض الموقع الجديد الصور والمواد التي سبق نشرها ضمن القنوات العامة لمساحة القصر. ويجب أن تظل أي مواد جديدة غير منشورة أو بيانات شخصية إضافية خارج الموقع العام إلى أن تعتمدها المؤسسة.',
      en: 'The new website reuses photographs and media previously published through Alqaser’s public channels. Any new unpublished material or additional personal data should remain outside the public website until the institution approves it.',
      arStatus: 'pending_review',
      enStatus: 'draft_translation',
    },
    status: 'pending_review',
  },
  {
    id: 'contact-privacy',
    title: {
      ar: '5. استفسارات الخصوصية وتصحيح البيانات',
      en: '5. Privacy inquiries and data correction',
      arStatus: 'pending_review',
      enStatus: 'draft_translation',
    },
    body: {
      ar: 'سيُدرج هنا عنوان مسؤول الخصوصية الرسمي وقنوات طلب الاطلاع أو التصحيح أو السحب فور تعيينهم من قِبل الإدارة.',
      en: 'The designated privacy contact and official channels for access, correction, or withdrawal requests will be published here once formally appointed by management.',
      arStatus: 'pending_review',
      enStatus: 'draft_translation',
    },
    status: 'pending_review',
  },
];

/* -------------------------------------------------------------------------- */
/* Governance-aware selectors (production hides unapproved items by default)  */
/* -------------------------------------------------------------------------- */

export function getVisiblePrograms(preview = isPreviewUnapprovedEnabled()): ProgramDetailRecord[] {
  return preview
    ? PROGRAMS
    : PROGRAMS.filter((p) => p.approvalStatus === 'approved' && p.status === 'PUBLISHED');
}

export function getProgramBySlug(
  slug: string,
  preview = isPreviewUnapprovedEnabled(),
): ProgramDetailRecord | undefined {
  return getVisiblePrograms(preview).find((p) => p.slug === slug);
}

export function getVisibleNews(preview = isPreviewUnapprovedEnabled()): NewsDetailRecord[] {
  return preview
    ? NEWS_POSTS
    : NEWS_POSTS.filter((n) => n.approvalStatus === 'approved' && Boolean(n.publishedAt));
}

export function getNewsBySlug(
  slug: string,
  preview = isPreviewUnapprovedEnabled(),
): NewsDetailRecord | undefined {
  return getVisibleNews(preview).find((n) => n.slug === slug);
}

export function getVisiblePartners(preview = isPreviewUnapprovedEnabled()): PartnerDto[] {
  return preview ? PARTNERS : PARTNERS.filter((p) => p.approvalStatus === 'approved');
}

export function getVisibleGalleryItems(preview = isPreviewUnapprovedEnabled()): GalleryItemDto[] {
  return preview
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(
        (g) =>
          g.approvalStatus === 'approved' &&
          (g.permissionStatus === 'approved_brand_asset' || g.permissionStatus === 'publicly_published_institutional_media'),
      );
}

export function getVisibleMetrics(preview = isPreviewUnapprovedEnabled()): MetricRecord[] {
  return preview ? IMPACT_METRICS : IMPACT_METRICS.filter((m) => m.status === 'approved');
}

export function getVisibleContacts(preview = isPreviewUnapprovedEnabled()): ContactChannelRecord[] {
  return preview
    ? CONTACT_CHANNELS
    : CONTACT_CHANNELS.filter((c) => c.status === 'approved');
}

export function getAssetIfAllowed(
  id: AssetId,
  preview = isPreviewUnapprovedEnabled(),
): MediaAssetRecord | null {
  const asset = (MEDIA_ASSETS as Record<string, MediaAssetRecord>)[id];
  if (!asset) {
    return null;
  }
  if ((asset.permissionStatus === 'approved_brand_asset' || asset.permissionStatus === 'publicly_published_institutional_media') && asset.approvalStatus === 'approved') {
    return asset;
  }
  return preview ? asset : null;
}
