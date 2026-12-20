import type { Metadata } from "next";
import { CONTACT_CONTENT, SITE_INFO } from "@/data/site-content";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { ContactDetailsCard } from "@/components/ContactDetailsCard";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: CONTACT_CONTENT.pageHeading,
  description: `Contact ${SITE_INFO.organizationName} in Baltimore, Maryland (${SITE_INFO.address.street}, ${SITE_INFO.address.city}, ${SITE_INFO.address.state} ${SITE_INFO.address.postalCode}).`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title={CONTACT_CONTENT.pageHeading}
        subtitle={`${SITE_INFO.organizationName} — ${SITE_INFO.address.fullMapAddress}`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <Section surface="canvas">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Office Details + Map */}
          <div className="space-y-6 lg:col-span-5">
            <ContactDetailsCard showDirectionsLink />

            <div className="overflow-hidden rounded-[2px] border border-border-subtle bg-paper">
              <div className="border-b border-border-subtle px-6 py-4">
                <h3 className="font-serif text-[1.125rem] font-medium text-navy-900">
                  Office Location
                </h3>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {SITE_INFO.address.fullMapAddress}
                </p>
              </div>
              <div className="relative h-[280px] w-full bg-stone">
                <iframe
                  title="LinkSource Consultants Office Location Map — 420 E. 25th Street, Suite 2C, Baltimore, MD 21218"
                  src={CONTACT_CONTENT.googleMapsEmbedUrl}
                  width="100%"
                  height="280"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Customer Request Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
