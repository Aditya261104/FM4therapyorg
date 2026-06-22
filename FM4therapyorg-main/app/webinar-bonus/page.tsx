import type { Metadata } from 'next';
import WebinarBonusGate from '@/components/WebinarBonusGate';

export const metadata: Metadata = {
  title: 'Webinar Bonus · FM4 Therapy',
  robots: { index: false, follow: false },
};

export default function WebinarBonusPage() {
  return <WebinarBonusGate />;
}
