import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import StickyMobileCta from '@/components/StickyMobileCta'
import JsonLd from '@/components/JsonLd'
import {
  CLINIC,
  MARSHALL_LOCATION,
  SEDALIA_LOCATION,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildSpeakableWebPageJsonLd,
  marshallFullAddress,
} from '@/lib/seo'
import { pageMeta } from '@/lib/page-metadata'

const PAGE_TITLE = 'Cardiology Care in Marshall, MO | PulsePoint Clinic'
const fullAddress = marshallFullAddress()
const columbiaAddress = `${CLINIC.address.streetAddress}, ${CLINIC.address.addressLocality}, ${CLINIC.address.addressRegion} ${CLINIC.address.postalCode}`
const startNote = MARSHALL_LOCATION.availabilityStart
  ? ` starting ${MARSHALL_LOCATION.availabilityStart}`
  : ''
const visitPlace = fullAddress
  ? `at ${MARSHALL_LOCATION.buildingName ? `${MARSHALL_LOCATION.buildingName}, ` : ''}${fullAddress}`
  : 'in Marshall, Missouri'

export const metadata: Metadata = pageMeta(
  MARSHALL_LOCATION.path,
  PAGE_TITLE,
  `Looking for a cardiologist in Marshall, MO? PulsePoint Clinic offers scheduled cardiology care for Marshall and Saline County patients. Call ${CLINIC.localPhoneDisplay}.`,
)

const MARSHALL_FAQS = [
  {
    question: 'Where does PulsePoint see patients in Marshall?',
    answer: fullAddress
      ? `PulsePoint Clinic sees patients ${visitPlace}. Columbia remains our main office at ${columbiaAddress}.`
      : `PulsePoint Clinic sees patients in Marshall on scheduled clinic days. Call ${CLINIC.localPhoneDisplay} for the visit location. Columbia remains our main office at ${columbiaAddress}.`,
  },
  {
    question: 'How do I schedule a Marshall appointment?',
    answer: `Call ${CLINIC.localPhoneDisplay} to check Marshall appointment availability, or use our online booking page when a Marshall visit is offered. You can also be seen at our Columbia main office.`,
  },
  {
    question: 'Do I need a referral?',
    answer:
      'PulsePoint Core Cardiology accepts new patients and physician referrals. Call the office to discuss scheduling and whether a referral is needed for your visit type or insurance plan.',
  },
  {
    question: 'What insurance do you accept?',
    answer: `PulsePoint accepts insurance for Core Cardiology services (evaluation and management of established or suspected cardiovascular conditions). Patients may still be responsible for copays, deductibles, coinsurance, and non-covered services. Call ${CLINIC.localPhoneDisplay} to confirm plan participation and benefits.`,
  },
  {
    question: 'Is Marshall a full-time PulsePoint clinic?',
    answer: `Marshall is scheduled cardiology care for Marshall and Saline County patients. Our main full-time clinic remains in Columbia, Missouri. Call ${CLINIC.localPhoneDisplay} for Marshall clinic-day availability.`,
  },
]

const SERVICES = [
  'Preventive cardiology and cardiac risk evaluation',
  'Hypertension, cholesterol, and coronary disease care',
  'Heart failure and arrhythmia evaluation',
  'Echocardiography, stress testing, and rhythm monitoring',
  'Cardiometabolic and executive heart health pathways',
  'Insurance-accepted Core Cardiology services',
]

const SERVICE_LINKS = [
  { href: '/services/preventive-cardiology', label: 'Core Cardiology' },
  { href: '/diagnostics', label: 'Heart Testing & Diagnostics' },
  { href: '/conditions', label: 'Heart Conditions' },
  { href: '/services/echocardiography', label: 'Echocardiography' },
  { href: '/premium-cardiovascular-care', label: 'Premium & Executive Care' },
  { href: '/cardiometabolic-weight-loss', label: 'Cardiometabolic & Weight' },
  { href: '/physicians', label: 'Our Cardiologists' },
  { href: '/patient-info', label: 'Patient FAQs' },
  { href: '/locations/columbia-mo', label: 'Columbia Main Office' },
  { href: SEDALIA_LOCATION.path, label: 'Cardiology in Sedalia, MO' },
]

const AREA_SERVED = [
  { '@type': 'City', name: 'Marshall, MO' },
  { '@type': 'AdministrativeArea', name: 'Saline County, MO' },
]

const sectionClass = 'px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-[72px]'
const headingClass =
  'font-display text-[1.8rem] font-bold leading-tight text-charcoal sm:text-[2.25rem]'
const primaryButton =
  'inline-flex min-h-[44px] items-center justify-center rounded-md bg-wine px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-wine-light'
const secondaryButton =
  'inline-flex min-h-[44px] items-center justify-center rounded-md border border-navy/20 px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-wine hover:text-wine'

export default function MarshallLocationPage() {
  const pageUrl = absoluteUrl(MARSHALL_LOCATION.path)
  const clinicRef = { '@id': `${CLINIC.url}/#clinic` }
  const description =
    'Scheduled cardiology care in Marshall, Missouri for Saline County patients. PulsePoint Clinic’s main office remains in Columbia, MO.'
  const directionsUrl = fullAddress
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`
    : null

  // Without a street address, describe a service from the main clinic; a
  // MedicalClinic entry with no street would be invalid local business data.
  const locationJsonLd = fullAddress
    ? {
        '@context': 'https://schema.org',
        '@type': 'MedicalClinic',
        '@id': `${pageUrl}#location`,
        name: `${CLINIC.name} — Marshall`,
        url: pageUrl,
        telephone: CLINIC.localPhoneHref,
        email: CLINIC.email,
        image: absoluteUrl('/assets/social-preview.png'),
        description,
        address: {
          '@type': 'PostalAddress',
          streetAddress: MARSHALL_LOCATION.streetAddress,
          addressLocality: MARSHALL_LOCATION.addressLocality,
          addressRegion: MARSHALL_LOCATION.addressRegion,
          postalCode: MARSHALL_LOCATION.postalCode,
          addressCountry: MARSHALL_LOCATION.addressCountry,
        },
        hasMap: directionsUrl,
        parentOrganization: clinicRef,
        areaServed: AREA_SERVED,
        medicalSpecialty: 'Cardiovascular',
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Cardiology care in Marshall, MO',
        serviceType: 'Cardiology',
        url: pageUrl,
        description,
        provider: clinicRef,
        areaServed: AREA_SERVED,
      }

  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: MARSHALL_LOCATION.label, path: MARSHALL_LOCATION.path },
    ]),
    locationJsonLd,
    buildFaqJsonLd(MARSHALL_FAQS),
    buildSpeakableWebPageJsonLd({
      path: MARSHALL_LOCATION.path,
      name: PAGE_TITLE,
      description: `Cardiologist serving Marshall and Saline County. Call ${CLINIC.localPhoneDisplay}.`,
      cssSelectors: ['#location-intro', '#marshall-contact'],
    }),
  ]

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main>
        <section className="bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-[76px]">
          <div className="mx-auto max-w-6xl">
            <p className="mb-2 text-[.68rem] font-semibold uppercase tracking-[2.5px] text-gold">
              Marshall &amp; Saline County, Missouri
            </p>
            <h1 className="max-w-4xl font-display text-[2.2rem] font-bold leading-[1.12] text-charcoal sm:text-[3rem] lg:text-[3.3rem]">
              Cardiologist in Marshall, MO
            </h1>
            <div className="my-5 h-[3px] w-12 rounded bg-wine" />
            <p id="location-intro" className="max-w-2xl text-[.98rem] leading-[1.75] text-muted">
              PulsePoint Clinic offers cardiology care for Marshall and Saline County patients{' '}
              {visitPlace} on scheduled clinic days{startNote}. Columbia remains our main office.
              Call to check Marshall appointment availability.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={`tel:${CLINIC.localPhoneHref}`} className={primaryButton}>
                Call {CLINIC.localPhoneDisplay}
              </a>
              <Link href="/book" className={secondaryButton}>
                Schedule Online
              </Link>
            </div>
          </div>
        </section>

        <section id="marshall-contact" className={`bg-graybg ${sectionClass}`}>
          <div
            className={`mx-auto grid max-w-6xl gap-10 ${fullAddress ? 'lg:grid-cols-[1fr_1.1fr]' : ''}`}
          >
            <div>
              <h2 className={headingClass}>How to schedule in Marshall</h2>
              <div className="mt-3 h-[3px] w-12 rounded bg-wine" />
              <div className="mt-8 space-y-5 text-[.92rem] leading-[1.7] text-charcoal/85">
                <div>
                  <p className="font-bold text-charcoal">Marshall location</p>
                  {fullAddress ? (
                    <address className="mt-1 not-italic text-muted">
                      {MARSHALL_LOCATION.buildingName ? (
                        <>
                          {MARSHALL_LOCATION.buildingName}
                          <br />
                        </>
                      ) : null}
                      {fullAddress}
                    </address>
                  ) : (
                    <p className="mt-1 text-muted">
                      Marshall, MO. Call our office for the visit location.
                    </p>
                  )}
                </div>
                <div>
                  <p className="font-bold text-charcoal">Availability</p>
                  <p className="mt-1 text-muted">
                    Scheduled clinic days{startNote}. Call to check Marshall appointment
                    availability.
                  </p>
                </div>
                <div>
                  <p className="font-bold text-charcoal">Phone</p>
                  <a href={`tel:${CLINIC.localPhoneHref}`} className="mt-1 block text-wine hover:underline">
                    {CLINIC.localPhoneDisplay} · Local office
                  </a>
                  <a href={`tel:${CLINIC.phoneHref}`} className="mt-1 block text-wine hover:underline">
                    {CLINIC.phoneDisplay} · {CLINIC.vanityPhone}
                  </a>
                </div>
                <div>
                  <p className="font-bold text-charcoal">Main office (Columbia)</p>
                  <p className="mt-1 text-muted">{columbiaAddress}</p>
                  <Link
                    href="/locations/columbia-mo"
                    className="mt-2 inline-block text-[.84rem] font-semibold text-wine hover:underline"
                  >
                    Columbia location details →
                  </Link>
                </div>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {directionsUrl ? (
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy/90"
                  >
                    Get Directions in Google Maps
                  </a>
                ) : null}
                <Link href="/book" className={secondaryButton}>
                  Book online
                </Link>
              </div>
            </div>

            {fullAddress ? (
              <div className="overflow-hidden rounded-md shadow-card">
                <iframe
                  title="PulsePoint Clinic — Marshall, MO location map"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`}
                  width="100%"
                  height="420"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : null}
          </div>
        </section>

        <section className={`bg-white ${sectionClass}`}>
          <div className="mx-auto max-w-6xl">
            <h2 className={headingClass}>Heart care for Marshall &amp; Saline County</h2>
            <div className="mt-3 h-[3px] w-12 rounded bg-wine" />
            <p className="mt-6 max-w-3xl text-[.94rem] leading-[1.75] text-muted">
              If you are looking for a heart doctor in Marshall or cardiology care near Marshall,
              PulsePoint Clinic&apos;s board-certified cardiologists provide preventive
              cardiology, diagnostics, and comprehensive cardiovascular care. Call to ask which
              services are available in Marshall. When a Marshall clinic day is not available,
              patients are welcome at our Columbia main office.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[.9rem] leading-[1.65] text-charcoal/85"
                >
                  <span className="mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-wine" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`bg-graybg ${sectionClass}`}>
          <div className="mx-auto max-w-6xl">
            <h2 className={headingClass}>Marshall cardiology FAQs</h2>
            <div className="mt-3 h-[3px] w-12 rounded bg-wine" />
            <div className="mt-8 space-y-4">
              {MARSHALL_FAQS.map((faq) => (
                <article key={faq.question} className="rounded-md bg-white p-5 shadow-card">
                  <h3 className="text-[1rem] font-bold text-charcoal">{faq.question}</h3>
                  <p className="mt-2 text-[.88rem] leading-[1.7] text-muted">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-navy px-5 py-12 text-white sm:px-8 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-[1.8rem] font-bold leading-tight sm:text-[2.25rem]">
              Services &amp; related pages
            </h2>
            <div className="mt-3 h-[3px] w-12 rounded bg-gold" />
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICE_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md border border-white/20 bg-white/5 px-4 py-3 text-[.88rem] font-semibold transition-colors hover:bg-white/10"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <StickyMobileCta />
    </>
  )
}
