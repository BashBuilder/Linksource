import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { SITE_INFO, CONTACT_CONTENT } from "@/data/site-content";

interface ContactDetailsCardProps {
  showDirectionsLink?: boolean;
}

export function ContactDetailsCard({ showDirectionsLink = true }: ContactDetailsCardProps) {
  return (
    <div className="rounded-[2px] border border-border-subtle bg-paper p-6 sm:p-8">
      <h2 className="font-serif text-[1.5rem] font-medium text-navy-900">
        {SITE_INFO.organizationName}
      </h2>
      <p className="mt-1 text-sm text-ink-muted">{SITE_INFO.brandTagline}</p>

      <address className="mt-6 space-y-5 border-t border-border-subtle pt-6 not-italic text-[0.9375rem] text-ink-primary">
        <div className="flex items-start gap-3.5">
          <MapPin className="mt-1 h-4 w-4 shrink-0 text-bronze-dark" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-muted">
              Headquarters
            </p>
            <p className="mt-1 font-medium text-navy-900">{SITE_INFO.address.street}</p>
            <p>
              {SITE_INFO.address.city}, {SITE_INFO.address.state} {SITE_INFO.address.postalCode}
            </p>
            <p>{SITE_INFO.address.country}</p>
            {showDirectionsLink && (
              <a
                href={CONTACT_CONTENT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-bronze underline-offset-4 transition-[color] duration-150 hover:text-navy-700"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="flex items-start gap-3.5 border-t border-border-subtle pt-5">
          <Phone className="mt-1 h-4 w-4 shrink-0 text-bronze-dark" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-muted">
              Telephone
            </p>
            <a
              href={SITE_INFO.phone.href}
              className="mt-1 block font-semibold text-navy-900 tabular-nums underline decoration-border-strong underline-offset-4 transition-[color] duration-150 hover:text-navy-700"
            >
              {SITE_INFO.phone.label}
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3.5 border-t border-border-subtle pt-5">
          <Mail className="mt-1 h-4 w-4 shrink-0 text-bronze-dark" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-ink-muted">
              Email
            </p>
            <a
              href={SITE_INFO.email.href}
              className="mt-1 block font-semibold text-navy-900 underline decoration-border-strong underline-offset-4 transition-[color] duration-150 hover:text-navy-700"
            >
              {SITE_INFO.email.address}
            </a>
          </div>
        </div>
      </address>
    </div>
  );
}
