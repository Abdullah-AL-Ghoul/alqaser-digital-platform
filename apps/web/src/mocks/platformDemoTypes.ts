import type {
  ApplicationRequestType,
  ApplicationStatus,
  CreateRegistrationRequestDto,
} from '@alqaser/contracts';

export type DemoRecordMode = 'dev_mock';
export type DemoAttendanceStatus = 'present' | 'absent';
export type DemoNewsStatus = 'draft' | 'published';

export interface DemoLocalizedText {
  ar: string;
  en: string;
}

export type CreateDemoApplicationInput = Omit<CreateRegistrationRequestDto, 'email'> & {
  email: string;
};

export interface DemoApplication {
  id: string;
  referenceCode: string;
  type: ApplicationRequestType;
  fullName: string;
  email: string;
  phone: string;
  details: string;
  programSlug?: string;
  privacyAcknowledged: boolean;
  status: ApplicationStatus;
  submittedAt: string;
  mode: DemoRecordMode;
}

export interface DemoStudentProfile {
  id: string;
  referenceCode: string;
  fullName: string;
  email: string;
  phone: string;
  registrationStatus: 'APPROVED';
  mode: DemoRecordMode;
}

export interface DemoAttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: DemoAttendanceStatus;
  mode: DemoRecordMode;
}

export interface DemoNewsItem {
  id: string;
  title: DemoLocalizedText;
  summary: DemoLocalizedText;
  publishedAt: string;
  status: DemoNewsStatus;
  mode: DemoRecordMode;
}

export interface CreateDemoNewsInput {
  title: DemoLocalizedText;
  summary: DemoLocalizedText;
  publishedAt: string;
  status?: DemoNewsStatus;
}

export type UpdateDemoNewsInput = Partial<CreateDemoNewsInput>;
