import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import StickyMobileCta from '@/components/StickyMobileCta'
import JsonLd from '@/components/JsonLd'
import {
  CLINIC,
  SEDALIA_LOCATION,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildSpeakableWebPageJsonLd,
  sedaliaFullAddress,
} from '@/lib/seo'
import { pageMeta } from '@/lib/page-metadata'
import { FOOTER_SERVICE_LINKS } from '@/lib/service-pathways'

export const metadata: Metadata = pageMeta(
  SEDALIA_LOCATION.path,
  'Cardiology Care in Sedalia, MO | PulsePoint Clinic',
  'Cardiologist serving Sedalia, Marshall, and Pettis County, MO. PulsePoint Clinic offers scheduled cardiovascular care at Executive Center, 121 E Broadway Blvd, Suite 100, Sedalia. Call (573) 968-0800.',
)

const SEDALIA_FAQS = [
  {
    question: 'Where is the Sedalia office?',
    answer: `PulsePoint Clinic sees patients in Sedalia at ${SEDALIA_LOCATION.buildingName}, ${sedaliaFullAddress()}. Columbia remains our main office at ${CLINIC.address.streetAddress}, ${CLINIC.address.addressLocality}, ${CLINIC.address.addressRegion} ${CLINIC.address.postalCode}.`,
  },
  {
    question: 'Do you see patients from Marshall and Saline County?',
    answer: `Yes. Patients from Marshall and Saline County are welcome at our nearby Sedalia location at ${SEDALIA_LOCATION.buildingName}, ${sedaliaFullAddress()}. Call ${CLINIC.localPhoneDisplay} to check appointment availability.`,
  },
  {
    question: 'How do I schedule a Sedalia appointment?',
    answer: `Call ${CLINIC.localPhoneDisplay} to check Sedalia appointment availability, or self-schedule through our online booking page when a Sedalia visit type is offered. You can also be seen at our Columbia main office.`,
  },
  {
    question: 'Do I need a referral?',
    answer:
      'Many patients are referred by their primary care doctor or another specialist, and PulsePoint Core Cardiology also accepts new patients. Call the office to discuss scheduling and whether a referral is needed for your visit type or insurance plan.',
  },
  {
    question: 'What insurance do you accept?',
    answer: `PulsePoint accepts insurance for Core Cardiology services (evaluation and management of established or suspected cardiovascular conditions). Patients may still be responsible for copays, deductibles, coinsurance, and non-covered services. Call ${CLINIC.localPhoneDisplay} to confirm plan participation and benefits.`,
  },
  {
    question: 'Is Sedalia a full-time PulsePoint clinic?',
    answer: `No. Sedalia is scheduled or visiting cardiology care for Sedalia and Pettis County patients. Our main full-time clinic remains in Columbia, Missouri. Call ${CLINIC.localPhoneDisplay} for Sedalia clinic-day availability.`,
  },
]

const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(sedaliaFullAddress())}&output=embed`
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(sedaliaFullAddress())}`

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
]

export default function SedaliaLocationPage() {
  const fullAddress = sedaliaFullAddress()
  const columbiaAddress = `${CLINIC.address.streetAddress}, ${CLINIC.address.addressLocality}, ${CLINIC.address.addressRegion} ${CLINIC.address.postalCode}`

  const jsonLd = [
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Sedalia, MO', path: SEDALIA_LOCATION.path },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'MedicalClinic',
      '@id': `${absoluteUrl(SEDALIA_LOCATION.path)}#location`,
      name: `${CLINIC.name} — Sedalia`,
      alternateName: 'PulsePoint Cardiology Sedalia',
      url: absoluteUrl(SEDALIA_LOCATION.path),
      telephone: CLINIC.localPhoneHref,
      email: CLINIC.email,
      image: absoluteUrl('/assets/social-preview.png'),
      description:
        'Scheduled cardiology care in Sedalia, Missouri for Pettis County patients. PulsePoint Clinic’s main office remains in Columbia, MO.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: SEDALIA_LOCATION.streetAddress,
        addressLocality: SEDALIA_LOCATION.addressLocality,
        addressRegion: SEDALIA_LOCATION.addressRegion,
        postalCode: SEDALIA_LOCATION.postalCode,
        addressCountry: SEDALIA_LOCATION.addressCountry,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: SEDALIA_LOCATION.geo.latitude,
        longitude: SEDALIA_LOCATION.geo.longitude,
      },
      hasMap: DIRECTIONS_URL,
      parentOrganization: { '@id': `${CLINIC.url}/#clinic` },
      areaServed: [
        { '@type': 'City', name: 'Sedalia, MO' },
        { '@type': 'AdministrativeArea', name: 'Pettis County, MO' },
        { '@type': 'City', name: 'Marshall, MO' },
        { '@type': 'AdministrativeArea', name: 'Saline County, MO' },
        { '@type': 'Place', name: 'Central Missouri' },
      ],
      medicalSpecialty: 'Cardiology',
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        description: SEDALIA_LOCATION.availabilityNote,
      },
    },
    buildFaqJsonLd(SEDALIA_FAQS),
    buildSpeakableWebPageJsonLd({
      path: SEDALIA_LOCATION.path,
      name: 'Cardiology Care in Sedalia, MO | PulsePoint Clinic',
      description: `Cardiologist serving Sedalia, Marshall, and Pettis County at ${fullAddress}. Call ${CLINIC.localPhoneDisplay}.`,
      cssSelectors: ['#location-intro', '#sedalia-contact'],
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
              Serving Sedalia, Marshall &amp; Pettis County
            </p>
            <h1 className="max-w-4xl font-display text-[2.2rem] font-bold leading-[1.12] text-charcoal sm:text-[3rem] lg:text-[3.3rem]">
              Cardiologist in Sedalia, MO
            </h1>
            <div className="my-5 h-[3px] w-12 rounded bg-wine" />
            <p id="location-intro" className="max-w-2xl text-[.98rem] leading-[1.75] text-muted">
              PulsePoint Clinic is expanding access for Sedalia, Marshall, and Pettis County
              patients with
              scheduled cardiology care at {SEDALIA_LOCATION.buildingName}, {fullAddress},
              starting {SEDALIA_LOCATION.availabilityStart}. This is not a permanent full-time
              clinic — Columbia remains our main office. Call to check Sedalia appointment
              availability.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/book"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-wine px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-wine-light"
              >
                Schedule Consultation
              </Link>
              <a
                href={`tel:${CLINIC.localPhoneHref}`}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-navy/20 px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-wine hover:text-wine"
              >
                {CLINIC.localPhoneDisplay}
              </a>
            </div>
          </div>
        </section>

        <section id="sedalia-contact" className="bg-graybg px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-[72px]">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <h2 className="font-display text-[1.8rem] font-bold leading-tight text-charcoal sm:text-[2.25rem]">
                Sedalia address &amp; how to schedule
              </h2>
              <div className="mt-3 h-[3px] w-12 rounded bg-wine" />
              <div className="mt-8 space-y-5 text-[.92rem] leading-[1.7] text-charcoal/85">
                <div>
                  <p className="font-bold text-charcoal">Sedalia clinic address</p>
                  <address className="mt-1 not-italic text-muted">
                    {SEDALIA_LOCATION.buildingName}
                    <br />
                    {SEDALIA_LOCATION.streetAddress}
                    <br />
                    {SEDALIA_LOCATION.addressLocality}, {SEDALIA_LOCATION.addressRegion}{' '}
                    {SEDALIA_LOCATION.postalCode}
                  </address>
                </div>
                <div>
                  <p className="font-bold text-charcoal">Availability</p>
                  <p className="mt-1 text-muted">
                    Starting {SEDALIA_LOCATION.availabilityStart} on scheduled clinic days.
                    <br />
                    {SEDALIA_LOCATION.availabilityNote}.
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
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy/90"
                >
                  Get Directions in Google Maps
                </a>
                <Link
                  href="/book"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-navy/20 px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-wine hover:text-wine"
                >
                  Book online
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-md shadow-card">
              <iframe
                title="PulsePoint Clinic — Sedalia, MO location map"
                src={MAP_EMBED}
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-[72px]">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-[1.8rem] font-bold leading-tight text-charcoal sm:text-[2.25rem]">
              Heart care for Sedalia, Marshall &amp; Pettis County
            </h2>
            <div className="mt-3 h-[3px] w-12 rounded bg-wine" />
            <p className="mt-6 max-w-3xl text-[.94rem] leading-[1.75] text-muted">
              Board-certified cardiologists at PulsePoint Clinic provide preventive cardiology,
              diagnostics, and comprehensive cardiovascular care for patients across Central
              Missouri — including Sedalia, surrounding Pettis County communities, and nearby
              Marshall and Saline County. If you are looking for a cardiologist near Marshall,
              MO, our Sedalia location is an option close to home. When a
              Sedalia clinic day is not available, patients are welcome at our Columbia main
              office.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                'Preventive cardiology and cardiac risk evaluation',
                'Hypertension, cholesterol, and coronary disease care',
                'Heart failure and arrhythmia evaluation',
                'Echocardiography, stress testing, and rhythm monitoring',
                'Cardiometabolic and executive heart health pathways',
                'Insurance-accepted Core Cardiology services',
              ].map((item) => (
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

        <section className="bg-graybg px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-[72px]">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-[1.8rem] font-bold leading-tight text-charcoal sm:text-[2.25rem]">
              Sedalia cardiology FAQs
            </h2>
            <div className="mt-3 h-[3px] w-12 rounded bg-wine" />
            <div className="mt-8 space-y-4">
              {SEDALIA_FAQS.map((faq) => (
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
            <p className="mt-8 max-w-3xl text-[.86rem] leading-[1.65] text-white/70">
              Looking for a specific pathway? Explore{' '}
              {FOOTER_SERVICE_LINKS.slice(0, 3).map((link, index) => (
                <span key={link.href}>
                  {index > 0 ? ', ' : ''}
                  <Link href={link.href} className="font-semibold text-gold hover:underline">
                    {link.label}
                  </Link>
                </span>
              ))}
              , and more from our services menu.
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <StickyMobileCta />
    </>
  )
}
