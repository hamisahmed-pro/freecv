import type { Metadata } from 'next';
import TemplateGallery from '@/components/seo/TemplateGallery';
import { BreadcrumbJsonLd } from '@/components/seo/Breadcrumbs';

const canonical = 'https://cvyon.com/templates';
const title = 'Free Resume Templates — 180 ATS-Friendly Designs | Cvyon';
const description =
  'Browse 180 free ATS-friendly resume templates. No sign-up, no watermark, unlimited downloads. Preview a design or start building your resume.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    title,
    description,
    url: canonical,
    siteName: 'Cvyon',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export default function TemplatesIndexPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { label: 'Home', href: '/' },
          { label: 'Resume Templates', href: '/templates' },
        ]}
      />
      <TemplateGallery />
      {/* Authority links (2026-12-09): templates hub -> top guides. */}
      <section aria-label="Resume writing guides" className="mx-auto max-w-5xl px-6 py-10">
        <h2 className="text-xl font-semibold">Pair your template with a worked example</h2>
        <p className="mt-3">
          A design only carries you so far — the wording wins the interview. See how a strong
          application reads in our <a href="/blog/tutoring-resume-example" className="underline">tutoring resume examples</a>,
          compare the <a href="/blog/best-free-resume-templates" className="underline">best free resume templates</a> side
          by side, and check your finished file with the <a href="/ats-grader" className="underline">free ATS resume checker</a> before you apply.
        </p>
      </section>
    </>
  );
}
