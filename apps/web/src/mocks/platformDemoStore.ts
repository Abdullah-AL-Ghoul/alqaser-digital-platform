import type { ApplicationStatus } from '@alqaser/contracts';
import type {
  CreateDemoApplicationInput,
  CreateDemoNewsInput,
  DemoApplication,
  DemoAttendanceRecord,
  DemoAttendanceStatus,
  DemoNewsItem,
  DemoStudentProfile,
  UpdateDemoNewsInput,
} from './platformDemoTypes';

const initialStudents: DemoStudentProfile[] = [
  {
    id: 'demo-student-001',
    referenceCode: 'DEMO-STU-001',
    fullName: 'Demo Student One',
    email: 'student.one@example.invalid',
    phone: '0000000001',
    registrationStatus: 'APPROVED',
    mode: 'dev_mock',
  },
  {
    id: 'demo-student-002',
    referenceCode: 'DEMO-STU-002',
    fullName: 'Demo Student Two',
    email: 'student.two@example.invalid',
    phone: '0000000002',
    registrationStatus: 'APPROVED',
    mode: 'dev_mock',
  },
];

const initialAttendance: DemoAttendanceRecord[] = [
  {
    id: 'demo-attendance-001',
    studentId: 'demo-student-001',
    date: '2026-12-22',
    status: 'present',
    mode: 'dev_mock',
  },
  {
    id: 'demo-attendance-002',
    studentId: 'demo-student-001',
    date: '2026-12-18',
    status: 'absent',
    mode: 'dev_mock',
  },
  {
    id: 'demo-attendance-003',
    studentId: 'demo-student-002',
    date: '2026-12-22',
    status: 'present',
    mode: 'dev_mock',
  },
  {
    id: 'demo-attendance-004',
    studentId: 'demo-student-002',
    date: '2026-12-16',
    status: 'present',
    mode: 'dev_mock',
  },
];

const initialNews: DemoNewsItem[] = [
  {
    id: 'demo-news-001',
    title: {
      ar: 'إعلان تجريبي للمعاينة',
      en: 'Demo announcement for preview',
    },
    summary: {
      ar: 'هذا محتوى افتراضي لا يمثل إعلاناً حقيقياً صادراً عن المؤسسة.',
      en: 'This is synthetic content and is not a real institutional announcement.',
    },
    publishedAt: '2026-12-20',
    status: 'published',
    mode: 'dev_mock',
  },
];

let applications: DemoApplication[] = [];
let students: DemoStudentProfile[] = initialStudents.map((item) => ({ ...item }));
let attendance: DemoAttendanceRecord[] = initialAttendance.map((item) => ({ ...item }));
let news: DemoNewsItem[] = initialNews.map((item) => ({
  ...item,
  title: { ...item.title },
  summary: { ...item.summary },
}));
let nextApplicationSequence = 1;
let nextNewsSequence = 2;
let storeVersion = 0;
const storeListeners = new Set<() => void>();

/** Subscribes a client view to in-memory mutations; this is not a persistence layer. */
export function subscribeDemoStore(listener: () => void): () => void {
  storeListeners.add(listener);
  return () => storeListeners.delete(listener);
}

/** Stable primitive snapshot for React's useSyncExternalStore. */
export function getDemoStoreVersion(): number {
  return storeVersion;
}

function notifyDemoStoreChanged(): void {
  storeVersion += 1;
  for (const listener of storeListeners) listener();
}

function copyApplication(item: DemoApplication): DemoApplication {
  return { ...item };
}

function copyStudent(item: DemoStudentProfile): DemoStudentProfile {
  return { ...item };
}

function copyAttendance(item: DemoAttendanceRecord): DemoAttendanceRecord {
  return { ...item };
}

function copyNews(item: DemoNewsItem): DemoNewsItem {
  return {
    ...item,
    title: { ...item.title },
    summary: { ...item.summary },
  };
}

/** Returns synthetic application requests currently held in this module's memory. */
export function listDemoApplications(): DemoApplication[] {
  return applications.map(copyApplication);
}

/** Adds one synthetic registration request to the in-memory demo inbox. */
export function createDemoApplication(input: CreateDemoApplicationInput): DemoApplication {
  const email = input.email.trim();
  const fullName = input.fullName.trim();
  if (!email) throw new Error('A demo application requires an applicant email.');
  if (!fullName) throw new Error('A demo application requires an applicant name.');

  const sequence = nextApplicationSequence++;
  const application: DemoApplication = {
    id: 'demo-application-' + String(sequence).padStart(4, '0'),
    referenceCode: 'DEMO-APP-' + String(sequence).padStart(4, '0'),
    type: input.type,
    fullName,
    email,
    phone: input.phone.trim(),
    details: input.details.trim(),
    ...(input.programSlug ? { programSlug: input.programSlug } : {}),
    privacyAcknowledged: input.privacyAcknowledged,
    status: 'PENDING',
    submittedAt: new Date().toISOString(),
    mode: 'dev_mock',
  };

  applications = [application, ...applications];
  notifyDemoStoreChanged();
  return copyApplication(application);
}

export function getDemoApplication(id: string): DemoApplication | null {
  const item = applications.find((application) => application.id === id);
  return item ? copyApplication(item) : null;
}

export function updateDemoApplicationStatus(
  id: string,
  status: ApplicationStatus,
): DemoApplication | null {
  const index = applications.findIndex((application) => application.id === id);
  const current = applications[index];
  if (!current) return null;

  const updated = { ...current, status };
  applications[index] = updated;
  notifyDemoStoreChanged();
  return copyApplication(updated);
}

export function listDemoStudents(): DemoStudentProfile[] {
  return students.map(copyStudent);
}

/** Returns the single synthetic profile used by the Student Profile prototype. */
export function getDemoStudentProfile(): DemoStudentProfile | null {
  return students[0] ? copyStudent(students[0]) : null;
}

export function listDemoAttendance(): DemoAttendanceRecord[] {
  return attendance.map(copyAttendance);
}

export function updateDemoAttendanceRecord(
  id: string,
  status: DemoAttendanceStatus,
): DemoAttendanceRecord | null {
  const index = attendance.findIndex((record) => record.id === id);
  const current = attendance[index];
  if (!current) return null;

  const updated = { ...current, status };
  attendance[index] = updated;
  notifyDemoStoreChanged();
  return copyAttendance(updated);
}

export function listDemoNews(): DemoNewsItem[] {
  return news.map(copyNews);
}

export function createDemoNews(input: CreateDemoNewsInput): DemoNewsItem {
  const sequence = nextNewsSequence++;
  const item: DemoNewsItem = {
    id: 'demo-news-' + String(sequence).padStart(4, '0'),
    title: { ...input.title },
    summary: { ...input.summary },
    publishedAt: input.publishedAt,
    status: input.status ?? 'draft',
    mode: 'dev_mock',
  };

  news = [item, ...news];
  notifyDemoStoreChanged();
  return copyNews(item);
}

export function updateDemoNews(id: string, input: UpdateDemoNewsInput): DemoNewsItem | null {
  const index = news.findIndex((item) => item.id === id);
  const current = news[index];
  if (!current) return null;

  const updated: DemoNewsItem = {
    ...current,
    ...input,
    title: input.title ? { ...input.title } : { ...current.title },
    summary: input.summary ? { ...input.summary } : { ...current.summary },
  };
  news[index] = updated;
  notifyDemoStoreChanged();
  return copyNews(updated);
}

/** Resets only this module's in-memory fixtures; no browser or server persistence is involved. */
export function resetPlatformDemoStoreForTests(): void {
  applications = [];
  students = initialStudents.map((item) => ({ ...item }));
  attendance = initialAttendance.map((item) => ({ ...item }));
  news = initialNews.map((item) => ({
    ...item,
    title: { ...item.title },
    summary: { ...item.summary },
  }));
  nextApplicationSequence = 1;
  nextNewsSequence = 2;
  notifyDemoStoreChanged();
}
