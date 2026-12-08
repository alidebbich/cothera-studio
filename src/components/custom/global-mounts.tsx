// @polsia:user-owned — Root/global mounts rendered once by layout.tsx.
'use client';

import { WhatsAppFloat } from '@/components/custom/whatsapp-float';

export function GlobalMounts() {
  return <WhatsAppFloat />;
}
