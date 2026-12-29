// src/utils/socialConfig.ts
// Centralized, type-safe entity identity & social profile configuration for TRPsych Labs / TRPsikiyatri.
// Only empirically identity-verified direct brand profiles are included in Schema.org Organization.sameAs.
// Link hubs / aggregators and unverified profiles are kept strictly as visible UI contact links.

import { getSecondaryMainDomains } from './domainConfig';

export type SocialPlatformId =
  | 'linkedin'
  | 'youtube'
  | 'medium'
  | 'substack'
  | 'x'
  | 'bluesky'
  | 'linktree'
  | 'carrd'
  | 'taplink'
  | 'soloto'
  | 'creatorlane';

export type SocialLinkKind = 'brand_platform' | 'link_hub';

export type SocialVerificationStatus =
  | 'verified_brand'
  | 'verified_hub'
  | 'unverified';

export interface OfficialSocialProfile {
  id: SocialPlatformId;
  name: string;
  url: string;
  handle?: string;
  kind: SocialLinkKind;
  verificationStatus: SocialVerificationStatus;
  includeInOrganizationSameAs: boolean;
  includeInPersonSameAs: boolean;
  featuredInGrid: boolean;
  descriptionTr: string;
  descriptionEn: string;
}

export const OFFICIAL_SOCIAL_PROFILES: readonly OfficialSocialProfile[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: 'https://tr.linkedin.com/in/trpsikiyatri-b221b7459',
    kind: 'brand_platform',
    verificationStatus: 'unverified',
    includeInOrganizationSameAs: false,
    includeInPersonSameAs: false,
    featuredInGrid: true,
    descriptionTr: 'Kurumsal ağ bağlantısı',
    descriptionEn: 'Professional network link'
  },
  {
    id: 'youtube',
    name: 'YouTube',
    url: 'https://www.youtube.com/channel/UCSzC1ohghaVG8XOKkSNo7nw',
    handle: '@TRPsychLabs',
    kind: 'brand_platform',
    verificationStatus: 'verified_brand',
    includeInOrganizationSameAs: true,
    includeInPersonSameAs: false,
    featuredInGrid: true,
    descriptionTr: 'TRPsych Labs video kanalı',
    descriptionEn: 'TRPsych Labs video channel'
  },
  {
    id: 'medium',
    name: 'Medium',
    url: 'https://medium.com/@Trpsikiyatri',
    handle: '@Trpsikiyatri',
    kind: 'brand_platform',
    verificationStatus: 'verified_brand',
    includeInOrganizationSameAs: true,
    includeInPersonSameAs: false,
    featuredInGrid: true,
    descriptionTr: 'Makale ve editoryal notlar',
    descriptionEn: 'Editorial essays and notes'
  },
  {
    id: 'substack',
    name: 'Substack',
    url: 'https://substack.com/@trpsikiyatri',
    handle: '@trpsikiyatri',
    kind: 'brand_platform',
    verificationStatus: 'verified_brand',
    includeInOrganizationSameAs: true,
    includeInPersonSameAs: false,
    featuredInGrid: true,
    descriptionTr: 'Bülten ve bilimsel özetler',
    descriptionEn: 'Newsletter and summaries'
  },
  {
    id: 'x',
    name: 'X',
    url: 'https://x.com/TRPsychLabs',
    handle: '@TRPsychLabs',
    kind: 'brand_platform',
    verificationStatus: 'unverified',
    includeInOrganizationSameAs: false,
    includeInPersonSameAs: false,
    featuredInGrid: true,
    descriptionTr: 'Güncel duyuru bağlantısı',
    descriptionEn: 'Social updates link'
  },
  {
    id: 'bluesky',
    name: 'Bluesky',
    url: 'https://bsky.app/profile/trpsych.bsky.social',
    handle: '@trpsych.bsky.social',
    kind: 'brand_platform',
    verificationStatus: 'verified_brand',
    includeInOrganizationSameAs: true,
    includeInPersonSameAs: false,
    featuredInGrid: true,
    descriptionTr: 'Açık bilimsel ağ profili',
    descriptionEn: 'Open social profile'
  },
  {
    id: 'linktree',
    name: 'Linktree',
    url: 'https://linktr.ee/Trpsikiyatri',
    handle: '@Trpsikiyatri',
    kind: 'link_hub',
    verificationStatus: 'verified_hub',
    includeInOrganizationSameAs: false,
    includeInPersonSameAs: false,
    featuredInGrid: true,
    descriptionTr: 'Resmi bağlantı merkezi',
    descriptionEn: 'Official link directory'
  },
  {
    id: 'carrd',
    name: 'Carrd',
    url: 'https://trpsikiyatri.carrd.co',
    kind: 'link_hub',
    verificationStatus: 'verified_hub',
    includeInOrganizationSameAs: false,
    includeInPersonSameAs: false,
    featuredInGrid: true,
    descriptionTr: 'Özet profil kartı',
    descriptionEn: 'Summary profile card'
  },
  {
    id: 'taplink',
    name: 'Taplink',
    url: 'https://psikiyatri.taplink.ws',
    kind: 'link_hub',
    verificationStatus: 'verified_hub',
    includeInOrganizationSameAs: false,
    includeInPersonSameAs: false,
    featuredInGrid: false,
    descriptionTr: 'Ek profil merkezi',
    descriptionEn: 'Additional profile hub'
  },
  {
    id: 'soloto',
    name: 'Solo.to',
    url: 'https://solo.to/trpsychlabs',
    kind: 'link_hub',
    verificationStatus: 'unverified',
    includeInOrganizationSameAs: false,
    includeInPersonSameAs: false,
    featuredInGrid: false,
    descriptionTr: 'Ek profil merkezi',
    descriptionEn: 'Additional profile hub'
  },
  {
    id: 'creatorlane',
    name: 'Creator Lane',
    url: 'https://creatorlanehq.com/l/aysawq8',
    kind: 'link_hub',
    verificationStatus: 'verified_hub',
    includeInOrganizationSameAs: false,
    includeInPersonSameAs: false,
    featuredInGrid: false,
    descriptionTr: 'Ek profil merkezi',
    descriptionEn: 'Additional profile hub'
  }
] as const;

export const VERIFIED_BRAND_SAME_AS_URLS: readonly string[] = OFFICIAL_SOCIAL_PROFILES
  .filter((profile) => profile.includeInOrganizationSameAs)
  .map((profile) => profile.url);

export const VERIFIED_PERSON_SAME_AS_URLS: readonly string[] = OFFICIAL_SOCIAL_PROFILES
  .filter((profile) => profile.includeInPersonSameAs)
  .map((profile) => profile.url);

export function getOrganizationSameAs(primaryDomain: string): string[] {
  const secondaryDomains = getSecondaryMainDomains(primaryDomain);
  return Array.from(new Set([...secondaryDomains, ...VERIFIED_BRAND_SAME_AS_URLS]));
}

export function getPersonSameAs(): string[] {
  return [...VERIFIED_PERSON_SAME_AS_URLS];
}
