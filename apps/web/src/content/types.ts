import type {
  ContentStatus,
  GalleryItemDto,
  ImagePermissionStatus,
  Locale,
  LocalizedText,
  NewsPostSummaryDto,
  PartnerDto,
  ProgramSummaryDto,
} from '@alqaser/contracts';

export type CoreAssetId =
  | 'logo'
  | 'focus'
  | 'hall'
  | 'workshop'
  | 'team'
  | 'pita';

export type AssetId = string;

export interface MediaAssetRecord {
  id: AssetId;
  sourcePath: string;
  webpSrc: string;
  avifSrc?: string;
  width: number;
  height: number;
  aspectRatio: string;
  /** Optional focal point for cover crops, e.g. center 42% or center top. */
  focalPoint?: string;
  permissionStatus: ImagePermissionStatus;
  approvalStatus: ContentStatus;
  containsIdentifiablePeople: boolean;
  containsEmbeddedContactOrThirdPartyLogo: boolean;
  reviewNoteAr: string;
  reviewNoteEn: string;
  alt: LocalizedText;
  caption?: LocalizedText;
}

export interface MetricRecord {
  id: string;
  rawValue: string;
  unit: LocalizedText;
  label: LocalizedText;
  source: string;
  status: ContentStatus;
  reviewNote: LocalizedText;
}

export interface ServiceRecord {
  id: string;
  index: string;
  iconName: 'study' | 'training' | 'freelance' | 'community' | 'logistics';
  title: LocalizedText;
  description: LocalizedText;
  source: string;
  status: ContentStatus;
}

export interface ProgramDetailRecord extends ProgramSummaryDto {
  description: LocalizedText;
  objectives: LocalizedText[];
  skills: LocalizedText[];
  eligibilityNote: LocalizedText;
  durationNote: LocalizedText;
  scheduleNote: LocalizedText;
  source: string;
}

export interface ContactChannelRecord {
  id: 'address' | 'hours' | 'email' | 'whatsapp' | 'instagram';
  label: LocalizedText;
  value: LocalizedText;
  href?: string;
  isExternal?: boolean;
  isLtr?: boolean;
  source: string;
  status: ContentStatus;
}

export interface NewsDetailRecord extends NewsPostSummaryDto {
  body: LocalizedText[];
  source: string;
}

export interface PrivacySectionRecord {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
  status: ContentStatus;
}

export type ResolvedLocaleText = string;

export function pickText(text: LocalizedText, locale: Locale): ResolvedLocaleText {
  return locale === 'ar' ? text.ar : text.en;
}

export type { ContentStatus, GalleryItemDto, ImagePermissionStatus, Locale, LocalizedText, PartnerDto };
