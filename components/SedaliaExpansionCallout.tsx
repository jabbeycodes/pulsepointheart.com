import Link from 'next/link'
import { CLINIC, SEDALIA_LOCATION, sedaliaFullAddress } from '@/lib/seo'

/** Homepage mention of scheduled Sedalia care — sits below the hero, not inside it. */
export default function SedaliaExpansionCallout() {
  return (
    <section
      aria-labelledby="sedalia-expansion-heading"
      className="border-y border-[#E8EDF3] bg-white px-5 py-10 sm:px-8 sm:py-12 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-[.68rem] font-semibold uppercase tracking-[2.5px] text-gold">
          Expanding access
        </p>
        <h2
          id="sedalia-expansion-heading"
          className="max-w-3xl font-display text-[1.65rem] font-bold leading-[1.2] text-navy sm:text-[2rem]"
        >
          Now scheduling cardiology care in Sedalia, MO
        </h2>
        <div className="my-4 h-[3px] w-12 rounded bg-wine" />
        <p className="max-w-3xl text-[.95rem] leading-[1.7] text-charcoal/85">
          Starting {SEDALIA_LOCATION.availabilityStart}, PulsePoint Clinic will see patients on
          scheduled clinic days at {SEDALIA_LOCATION.buildingName}, {sedaliaFullAddress()}. Patients from nearby
          Marshall are welcome too.
          Sedalia is visiting / scheduled care — our main office remains in Columbia. Call{' '}
          <a href={`tel:${CLINIC.localPhoneHref}`} className="font-semibold text-wine hover:underline">
            {CLINIC.localPhoneDisplay}
          </a>{' '}
          to check Sedalia appointment availability.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link
            href={SEDALIA_LOCATION.path}
            className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-wine px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-wine-light"
          >
            Sedalia Location Details
          </Link>
          <Link
            href="/locations/columbia-mo"
            className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-navy/20 px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-wine hover:text-wine"
          >
            Columbia Main Office
          </Link>
        </div>
      </div>
    </section>
  )
}
