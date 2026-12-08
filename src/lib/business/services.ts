// @polsia:user-owned — Cothéra Studio inquiry project types.

export const contactProjectTypes = [
  'vitrine',
  'menu_qr_admin',
  'complet',
  'maintenance',
  'other',
] as const;

export type ContactProjectType = (typeof contactProjectTypes)[number];
