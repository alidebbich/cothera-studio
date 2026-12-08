// @polsia:user-owned — Cothéra Studio inquiry project types.

export const contactProjectTypes = [
  'website',
  'app',
  'booking_dashboard',
  'seo',
  'branding_logo',
  'video_content',
  'maintenance',
  'other',
] as const;

export type ContactProjectType = (typeof contactProjectTypes)[number];
