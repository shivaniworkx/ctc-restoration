import { Link, useParams } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { BUSINESS } from '@/data/business';
import { getService, getCity, serviceCityPath, SERVICES, CITIES } from '@/data/servicesAndCities';
import { applySeo, localBusinessSchema } from '@/lib/seo';
import { CallNowCta, PageHero } from '@/components/Cta';
import NotFoundPage from '@/pages/NotFoundPage';

export default function ServiceLocationPage() {
  const { slug } = useParams<{ slug: string }>();
  const matched = (slug ?? '').match(/^(.+)-(phoenix|scottsdale|tempe|mesa|chandler|gilbert|glendale|peoria|surprise|goodyear)-az$/);

  if (!matched) return <NotFoundPage />;

  const service = getService(matched[1]);
  const city = getCity(`${matched[2]}-az`);

  if (!service || !city) return <NotFoundPage />;

  const path = serviceCityPath(service.slug, city.slug);

  const PAGE_OVERRIDES: Record<string, { title: string; description: string }> = {
    '/water-damage-restoration-chandler-az': {
      title: 'Water Damage Restoration Chandler AZ | CTC Restoration',
      description:
        'Need water damage restoration in Chandler, AZ? CTC Restoration handles water extraction, structural drying, cleanup & repairs for homes and businesses. Call (602) 579-6119.',
    },
    '/water-extraction-chandler-az': {
      title: 'Water Extraction Chandler AZ | Standing Water Removal',
      description:
        'Fast water extraction in Chandler, AZ. CTC Restoration removes standing water, dries soaked flooring and drywall, and helps prevent mold. Call (602) 579-6119.',
    },
    '/water-removal-mesa-az': {
      title: 'Water Removal & Mitigation Mesa AZ | CTC Restoration',
      description:
        'Water removal and water mitigation in Mesa, AZ. Speak directly with CTC Restoration for standing water removal, structural drying & cleanup. Call (602) 579-6119.',
    },
    '/water-extraction-mesa-az': {
      title: 'Water Extraction Company Mesa AZ | CTC Restoration',
      description:
        'Looking for a water extraction company in Mesa, AZ? CTC Restoration provides thorough water extraction, moisture control & drying. Call (602) 579-6119.',
    },
    '/water-extraction-phoenix-az': {
      title: 'Water Extraction Services Phoenix AZ | CTC Restoration',
      description:
        'Professional water extraction services in Phoenix, AZ for burst pipes, floods & appliance leaks. Residential and commercial support. Call (602) 579-6119.',
    },
    '/water-damage-restoration-mesa-az': {
      title: 'Water Damage Restoration Mesa AZ | CTC Restoration',
      description:
        'Trusted water damage restoration in Mesa, AZ. Water cleanup, water mitigation, structural drying & repairs for homes and businesses. Call (602) 579-6119.',
    },
    '/water-removal-chandler-az': {
      title: 'Water Removal Chandler AZ | Standing Water Cleanup',
      description:
        'Emergency water removal in Chandler, AZ. CTC Restoration removes standing water from burst pipes, floods & appliance leaks. Call (602) 579-6119.',
    },
    '/water-damage-repair-chandler-az': {
      title: 'Water Damage Repair Chandler AZ | CTC Restoration',
      description:
        'Water damage repair in Chandler, AZ for drywall, ceilings, floors & framing. Speak directly with CTC Restoration at (602) 579-6119.',
    },
    '/water-damage-restoration-scottsdale-az': {
      title: 'Water Damage Restoration Scottsdale AZ | CTC Restoration',
      description:
        'Water damage restoration in Scottsdale, AZ. Complete water cleanup, extraction, structural drying & repair services. Call (602) 579-6119.',
    },
    '/water-damage-restoration-gilbert-az': {
      title: 'Water Damage Restoration Gilbert AZ | CTC Restoration',
      description:
        'Water damage restoration in Gilbert, AZ. Fast water extraction, structural drying & cleanup for residential and commercial properties. Call (602) 579-6119.',
    },
  };

  const override = PAGE_OVERRIDES[path];
  const title = override?.title ?? `${service.name} in ${city.name}, AZ | CTC Restoration`;
  const description =
    override?.description ??
    `${service.name} in ${city.name}, AZ from CTC Restoration. ${service.tagline} Call (602) 579-6119 to speak with our team.`;

  applySeo({
    title,
    description,
    path,
    jsonLd: [
      localBusinessSchema(),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.name,
        serviceType: service.serviceSchema,
        provider: { '@type': 'HomeAndConstructionBusiness', name: BUSINESS.name },
        areaServed: {
          '@type': 'City',
          name: city.name,
          containedInPlace: { '@type': 'State', name: 'Arizona' },
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BUSINESS.siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${BUSINESS.siteUrl}/services` },
          { '@type': 'ListItem', position: 3, name: `${service.name} in ${city.name}`, item: `${BUSINESS.siteUrl}${path}` },
        ],
      },
    ],
  });

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);
  const otherCities = CITIES.filter((c) => c.slug !== city.slug).slice(0, 5);

  return (
    <>
      <PageHero
        eyebrow={service.name}
        title={`${service.name} in ${city.name}, AZ`}
        description={service.tagline}
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: `${service.name} in ${city.name}` },
        ]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-content items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
              {service.name} for {city.name} properties, one call away
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              {service.intro(city.name, city.county)}
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              CTC Restoration is a water damage restoration service located at{' '}
              {BUSINESS.address.full}. Call us to discuss your property, confirm service
              availability in {city.name}, and arrange next steps directly with our team.
            </p>
            <a
              href={BUSINESS.phoneHref}
              className="mt-7 inline-flex items-center gap-2.5 rounded-xl bg-pro px-7 py-3.5 font-semibold text-white shadow-md transition-all hover:bg-pro-light hover:shadow-lg"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>
          <div className="overflow-hidden rounded-2xl shadow-card">
            <img
              src={service.heroImage}
              alt={service.heroAlt.replace('Arizona', city.name)}
              className="h-80 w-full object-cover lg:h-[26rem]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="bg-mist py-14 lg:py-20">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-pro">
              Common Problems
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              What {service.name.toLowerCase()} addresses in {city.name}
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {service.problems.map((p) => (
              <article
                key={p.title}
                className="rounded-2xl bg-white p-7 shadow-card transition-shadow hover:shadow-card-hover"
              >
                <h3 className="font-semibold text-navy">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-content items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="overflow-hidden rounded-2xl shadow-card order-2 lg:order-1">
            <img
              src={city.image}
              alt={city.imageAlt}
              className="h-72 w-full object-cover lg:h-96"
              loading="lazy"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-pro">Our Process</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              How {service.name.toLowerCase()} works
            </h2>
            <ol className="mt-6 space-y-5">
              {service.process.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy font-display text-sm font-bold text-aqua">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-navy">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-mist py-14 lg:py-20">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-pro">
              Serving {city.name}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              Local context for {city.name}, Arizona
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">{city.context}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Areas we discuss with {city.name} customers include {city.neighborhoods}.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                to={serviceCityPath(s.slug, city.slug)}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-pro/40 hover:shadow-card"
              >
                <h3 className="font-semibold text-navy group-hover:text-pro">
                  {s.name} in {city.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-content">
          <div className="rounded-2xl border border-slate-200 p-8">
            <h2 className="font-display text-xl font-bold text-navy">
              {service.name} in nearby areas
            </h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {otherCities.map((c) => (
                <Link
                  key={c.slug}
                  to={serviceCityPath(service.slug, c.slug)}
                  className="rounded-full border border-slate-200 bg-mist px-4 py-2 text-sm font-medium text-charcoal transition-colors hover:border-pro/40 hover:text-pro"
                >
                  {service.name} in {c.name}, AZ
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-10 rounded-2xl border border-slate-200 bg-mist p-8">
            <h2 className="font-display text-xl font-bold text-navy">
              Frequently Asked Questions — {service.name} in {city.name}
            </h2>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              {[
                {
                  q: `How quickly should water damage in ${city.name} be addressed?`,
                  a: 'Water damage should be assessed as soon as possible. Delays allow moisture to spread into drywall, subfloors, and framing.',
                },
                {
                  q: 'Does CTC Restoration provide emergency water damage services?',
                  a: `Call ${BUSINESS.phoneDisplay} directly to speak with our team and confirm current dispatch availability for ${city.name}.`,
                },
                {
                  q: 'Can water damage affect walls and ceilings?',
                  a: 'Yes. Water travels through building materials and can affect drywall, insulation, ceilings, and flooring even when surface water is gone.',
                },
                {
                  q: 'Does insurance cover water damage restoration?',
                  a: 'Coverage depends on the cause of damage, policy terms, exclusions, and individual circumstances. Review your policy with your insurer.',
                },
              ].map((faq) => (
                <div key={faq.q} className="rounded-xl bg-white p-5 shadow-sm">
                  <h3 className="font-semibold text-navy">{faq.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
          <CallNowCta
            className="mt-10"
            heading={`Need ${service.name} in ${city.name}?`}
            body={`Call CTC Restoration at ${BUSINESS.phoneDisplay} and speak with our team about your property.`}
          />
        </div>
      </section>
    </>
  );
}
