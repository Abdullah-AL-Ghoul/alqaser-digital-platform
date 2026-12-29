/**
 * Shared public CMS & content governance contracts (SRS v1.0 §6.1, §10.1, §12.5).
 * Every piece of institutional text or media carries an explicit approval status.
 */

export type Locale = 'ar' | 'en';

export type ContentStatus =
  | 'approved'
  | 'pending_review'
  | 'draft_translation'
  | 'unverified'
  | 'hidden';

export type ImagePermissionStatus =
  | 'approved_brand_asset'
  | 'publicly_published_institutional_media'
  | 'pending_consent_review'
  | 'pending_third_party_rights'
  | 'restricted_pii_visible'
  | 'hidden';

export interface LocalizedText {
  ar: string;
  en: string;
  arStatus: ContentStatus;
  enStatus: ContentStatus;
}

export interface ProgramSummaryDto {
  id: string;
  slug: string;
  status: 'DRAFT' | 'PUBLISHED' | 'ACTIVE' | 'COMPLETED' | 'ARCHIVED';
  approvalStatus: ContentStatus;
  category: string;
  audience: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  trainingHours?: number;
  hoursVerified: boolean;
  registrationOpen: boolean;
  imageId?: string;
}

export interface NewsPostSummaryDto {
  id: string;
  slug: string;
  category: 'news' | 'event' | 'announcement';
  publishedAt: string | null;
  approvalStatus: ContentStatus;
  title: LocalizedText;
  excerpt: LocalizedText;
  coverImageId?: string;
}

export interface PartnerDto {
  id: string;
  slug: string;
  name: LocalizedText;
  relationshipSummary: LocalizedText;
  approvalStatus: ContentStatus;
  logoRightsStatus: ImagePermissionStatus;
  documentationImageId?: string;
  websiteUrl?: string;
}

export interface GalleryItemDto {
  id: string;
  category: 'space' | 'study' | 'training' | 'events' | 'team' | 'partnerships';
  imageId: string;
  alt: LocalizedText;
  caption?: LocalizedText;
  permissionStatus: ImagePermissionStatus;
  approvalStatus: ContentStatus;
}
