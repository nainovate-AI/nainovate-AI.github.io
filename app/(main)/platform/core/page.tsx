import type { Metadata } from "next";
import CorePageClient from "@/components/pages/CorePageClient";

const DESCRIPTION =
  'How agents are built in GenX: one task per agent, with its data, tools, model and prompt, tested in the Playground and test suites before it is published to Nia.';

export const metadata: Metadata = {
  title: 'Agent engine',
  description: DESCRIPTION,
  alternates: { canonical: '/platform/core' },
  openGraph: {
    title: 'Agent engine in GenX',
    description: DESCRIPTION,
    images: ['/images/og-home.jpg'],
  },
};

export default function CorePage() {
  return <CorePageClient />;
}
