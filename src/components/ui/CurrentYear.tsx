'use client';

import { useCurrentMonth } from '@/lib/useCurrentMonth';

export default function CurrentYear() {
  return <>{useCurrentMonth().year}</>;
}
