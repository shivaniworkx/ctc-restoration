import { Link } from 'react-router-dom';
import {
  Droplet,
  MapPin,
  Phone,
  ShieldCheck,
  ClipboardList,
  Search,
  Sparkles,
  AlertTriangle,
  Home,
  Building2,
  Clock,
  CloudRain,
  Wrench,
  Waves,
  ThermometerSun,
  CheckCircle2,
  Flame,
  Hammer,
  ShieldAlert,
} from 'lucide-react';
import { BUSINESS } from '@/data/business';
import { SERVICES, CITIES, serviceCityPath } from '@/data/servicesAndCities';
import { applySeo, localBusinessSchema, websiteSchema } from '@/lib/seo';
import { CallNowCta } from '@/components/Cta';

const HERO_IMG =
  'https://images.pexels.com/photos/28447774/pexels-photo-28447774.jpeg?auto=compress&cs=tinysrgb&w=1920';

const faqs = [
  {
    q: 'What does CTC Restoration do?',
    a: 'CTC Restoration is a water damage restoration service based in Phoenix, Arizona. We handle the full recovery from water damage — water removal and extraction, structural drying, cleanup, and repairs — for homes and businesses across the Phoenix metro area.',
  },
  {
    q: 'How do I get started?',
    a: 'Everything begins with a phone call. Call (602) 579-6119, describe the water damage or flooding at your property, and our team will discuss your situation and the next steps.',
  },
  {
    q: 'Which areas does CTC Restoration serve?',
    a: 'We are based in Phoenix and serve communities across the Valley of the Sun, including Scottsdale, Tempe, Mesa, Chandler, Gilbert, Glendale, Peoria, Surprise, and Goodyear. Call to confirm service availability for your location.',
  },
  {
    q: 'How quickly should I call after discovering water damage?',
    a: 'As soon as possible. Water soaks into drywall, subfloors, and framing within hours, and moisture that is left behind can lead to warping, odors, and mold growth. Calling early limits the total damage to your property.',
  },
  {
    q: 'Can you help with water damage in basements and lower levels?',
    a: 'Yes. Basement and lower-level water damage is one of the services we discuss with customers. Water collects at the lowest point of a property, so prompt removal and thorough drying matter most there.',
  },
  {
    q: 'Can I schedule service online?',
    a: 'No. CTC Restoration handles every request directly by phone so you can speak with our team about your property, ask questions, and arrange next steps in one conversation.',
  },
  {
    q: 'Do you work with both homes and commercial properties?',
    a: 'Yes. We assist homeowners, landlords, property managers, and commercial business owners across Phoenix and the surrounding Valley cities.',
  },
  {
    q: 'What should I do right after discovering water damage?',
    a: 'If it is safe to do so, shut off the water source, avoid standing water near electrical outlets, move small valuables to a dry area, and call (602) 579-6119 right away.',
  },
  {
    q: 'Does Phoenix monsoon season cause hidden water damage?',
    a: 'Yes. Heavy monsoon rain and wind can push water under roof tiles, around stucco penetrations, and through window seals, soaking insulation and drywall before stains appear.',
  },
  {
    q: 'What types of water damage do you handle?',
    a: 'We handle clean water from burst pipes and supply lines, gray water from appliances and AC condensate lines, and storm or floodwater intrusion.',
  },
];

const steps = [
  {
    icon: Phone,
    title: 'Call CTC Restoration',
    body: `Dial ${BUSINESS.phoneDisplay} and speak directly with our team about your property.`,
  },
  {
    icon: ClipboardList,
    title: 'Explain the damage',
    body: 'Describe the water damage, flooding, or moisture problems affecting your home or business.',
  },
  {
    icon: Search,
    title: 'Discuss services and next steps',
    body: 'We review your situation, explain the restoration services available, and outline what happens next.',
  },
  {
    icon: ShieldCheck,
    title: 'Coordinate by phone',
    body: 'Scheduling and coordination are handled directly with our team over the phone — no forms, no waiting.',
  },
];

const warningSigns = [
  {
    title: 'Stains on ceilings or walls',
    body: 'Brown or yellow discoloration means water has already traveled through the material above — the leak behind it may still be active.',
  },
  {
    title: 'Bubbling or peeling paint',
    body: 'Paint and wall coverings bubble when moisture pushes from behind, often along baseboards where water pooled first.',
  },
  {
    title: 'Warped or buckling floors',
    body: 'Hardwood that cups, laminate that lifts at the seams, or carpet that stays damp points to moisture trapped underneath.',
  },
  {
    title: 'Musty odors',
    body: 'A persistent damp smell usually means hidden moisture in padding, wall cavities, or under flooring that never fully dried.',
  },
];

const commonCauses = [
  {
    icon: CloudRain,
    title: 'Monsoon Storms & Roof Leaks',
    body: 'Seasonal desert storms bring sudden downpours and high winds that overwhelm gutters, flashings, and flat roofs.',
  },
  {
    icon: Wrench,
    title: 'Burst & Aging Supply Lines',
    body: 'Braided hoses, copper pinhole leaks, and corroded valves under sinks or behind walls can release gallons per minute.',
  },
  {
    icon: Waves,
    title: 'Appliance & Water Heater Failures',
    body: 'Washing machines, dishwashers, refrigerators, and failing water heaters are among the most frequent sources of indoor flooding.',
  },
  {
    icon: ThermometerSun,
    title: 'HVAC & Condensate Backups',
    body: 'In Arizona’s heat, air conditioners run nonstop. Clogged condensate drain lines can overflow into attics, ceilings, and closets.',
  },
];

const damageTimeline = [
  {
    time: 'Within Minutes',
    title: 'Water spreads rapidly',
    body: 'Standing water seeps into carpet, padding, baseboards, and subfloors, wicking upward into porous drywall.',
  },
  {
    time: 'Within Hours',
    title: 'Materials begin to swell',
    body: 'Drywall softens, wood flooring starts to cup or warp, and furniture finishes can stain or delaminate.',
  },
  {
    time: '24 to 48 Hours',
    title: 'Odors and microbial risk rise',
    body: 'Trapped moisture in wall cavities and under flooring creates musty odors and conditions where mold can begin to develop.',
  },
  {
    time: 'Beyond 48 Hours',
    title: 'Structural & repair scope grows',
    body: 'Prolonged saturation weakens framing, ruins insulation, and turns a manageable drying job into a larger reconstruction project.',
  },
];

export default function HomePage() {
  applySeo({
    title: 'Water Damage Restoration Phoenix AZ | CTC Restoration',
    description:
      'Need water damage restoration in Phoenix, AZ? Contact CTC Restoration for emergency water cleanup, extraction, structural drying and commercial restoration. Call today.',
    path: '/',
    jsonLd: [localBusinessSchema(), websiteSchema()],
  });

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy">
        <img
          src={HERO_IMG}
          alt="Suburban home surrounded by floodwater after heavy rain in Arizona"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40" />
        <div className="relative mx-auto max-w-content px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-aqua-light">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Phoenix, Arizona
            </p>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Water Damage Restoration in Phoenix, AZ
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-200 sm:text-xl">
              When unexpected water damage affects your home or commercial property, quick action
              can help limit further damage. CTC Restoration provides professional water damage
              cleanup, water extraction, structural drying and restoration services in Phoenix,
              Arizona.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-pro px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:bg-pro-light hover:shadow-xl"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call CTC Restoration
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-white/30 px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-white/10"
              >
                Request a Restoration Estimate
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-slate-200 bg-white" aria-label="Business information">
        <div className="mx-auto grid max-w-content gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            {
              title: 'Water Damage Restoration Service',
              body: 'CTC Restoration specializes in helping property owners address water damage.',
            },
            {
              title: 'Located in Phoenix, Arizona',
              body: `Our business location is ${BUSINESS.address.full}.`,
            },
            {
              title: 'Speak With Our Team Directly',
              body: `Every request is handled by phone at ${BUSINESS.phoneDisplay}. No forms, no waiting.`,
            },
          ].map((item) => (
            <div key={item.title} className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-mist text-pro">
                <Droplet className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-semibold text-navy">{item.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services — all ten */}
      <section className="bg-mist py-16 lg:py-24">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-pro">Our Services</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
              Complete Water Damage Restoration Services
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              From the first standing water to the final coat of paint, CTC Restoration handles
              every stage of recovery. Call to discuss your property and the help you need.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.slug}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card transition-shadow hover:shadow-card-hover"
              >
                <div className="overflow-hidden">
                  <img
                    src={service.cardImage}
                    alt={service.cardAlt}
                    className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-bold text-navy">{service.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.tagline}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Link
                      to={serviceCityPath(service.slug, 'phoenix-az')}
                      className="text-sm font-semibold text-pro transition-colors hover:text-pro-dark"
                    >
                      {service.name} in Phoenix
                    </Link>
                    <a
                      href={BUSINESS.phoneHref}
                      aria-label={`Call now about ${service.name}`}
                      className="ml-auto inline-flex items-center gap-2 rounded-lg bg-pro px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-pro-dark"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call Now
                    </a>
                  </div>
                </div>
              </article>
            ))}
            <article className="flex flex-col justify-center rounded-2xl bg-navy p-7 text-white">
              <Sparkles className="h-8 w-8 text-aqua" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-bold">Not sure what you need?</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                Describe the water damage at your property and our team will explain the
                restoration services available and the next steps.
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg bg-pro px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pro-light"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {BUSINESS.phoneDisplay}
              </a>
            </article>
          </div>
          <p className="mt-8 text-sm text-slate-500">
            View all of our work on the{' '}
            <Link to="/services" className="font-medium text-pro hover:underline">
              services overview
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Additional Restoration Services */}
      <section className="bg-mist py-16 lg:py-24">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-pro">
              Full-Service Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
              Additional Restoration &amp; Cleanup Services
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              Beyond water damage restoration, CTC Restoration supports Phoenix property owners
              with broader disaster recovery, remediation, and commercial cleanup services.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Flame,
                title: 'Fire & Smoke Damage',
                body: 'Soot removal, odor control, and structural cleanup after residential or commercial fire incidents.',
              },
              {
                icon: ShieldAlert,
                title: 'Mold Removal & Remediation',
                body: 'Containment, removal, and moisture control when dampness leads to indoor mold growth.',
              },
              {
                icon: Hammer,
                title: 'Demolition & Tear-Out',
                body: 'Controlled removal of unsalvageable drywall, flooring, and damaged building materials.',
              },
              {
                icon: Building2,
                title: 'Emergency & Biohazard Cleanup',
                body: 'Prompt commercial restoration, emergency board-up, and specialized biohazard handling.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-mist text-pro">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-pro">Why Choose Us</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
              Why Choose CTC Restoration
            </h2>
          </div>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {[
              {
                title: 'A Phoenix-based restoration company',
                body: `CTC Restoration operates from ${BUSINESS.address.full}, serving property owners across the Phoenix metro area.`,
              },
              {
                title: 'Focused on water damage restoration',
                body: 'We concentrate on one craft — helping property owners recover from water damage — rather than spreading across unrelated trades.',
              },
              {
                title: 'Direct phone access to our team',
                body: 'You always reach our team directly. Discuss your property, get answers, and arrange next steps in a single call.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-mist p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white text-pro shadow-sm">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Residential & Commercial */}
      <section className="bg-mist py-16 lg:py-24">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-pro">
              Who We Help
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
              Residential &amp; Commercial Water Damage Restoration
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              Whether water is affecting a family home or a commercial building, CTC Restoration
              helps property owners across Phoenix recover quickly and thoroughly.
            </p>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-card">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-pro">
                <Home className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-navy">
                Homeowners &amp; Residential Properties
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                From kitchen supply line leaks to flooded garages and lower levels, we help
                protect your home’s structure, flooring, and personal spaces.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                {[
                  'Single-family homes, townhomes, and condos',
                  'Burst pipes, water heater leaks, and appliance overflows',
                  'Carpet, hardwood, drywall, and baseboard drying',
                  'Direct communication so you know what to expect',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pro" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-card">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-mist text-pro">
                <Building2 className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-navy">
                Businesses &amp; Commercial Properties
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Downtime costs your business. We work with commercial property owners and
                managers to address water intrusion and restore safe, usable spaces.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                {[
                  'Offices, retail suites, warehouses, and multi-unit buildings',
                  'Roof leaks, plumbing backups, and sprinkler or pipe breaks',
                  'Targeted drying to minimize disruption to operations',
                  'Single point of contact by phone at ' + BUSINESS.phoneDisplay,
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pro" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Common Causes in Phoenix */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-pro">
              Common Causes
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
              Frequent Sources of Water Damage in Arizona
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              Desert homes and commercial buildings face distinct water risks — from summer
              monsoons to year-round air conditioning use.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {commonCauses.map((cause) => (
              <div
                key={cause.title}
                className="rounded-2xl border border-slate-200 bg-mist p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white text-pro shadow-sm">
                  <cause.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-semibold text-navy">{cause.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{cause.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warning signs */}
      <section className="bg-navy py-16 lg:py-24">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-aqua">
              Know the Signs
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Signs of Water Damage to Watch For
            </h2>
            <p className="mt-3 text-lg text-slate-300">
              Water damage is not always obvious. These are the warning signs Phoenix metro
              property owners should never ignore — if you spot any of them, call us.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {warningSigns.map((sign) => (
              <div key={sign.title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                <AlertTriangle className="h-6 w-6 text-aqua" aria-hidden="true" />
                <h3 className="mt-3 font-semibold text-white">{sign.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{sign.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Water Damage Timeline */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-pro">
              Why Timing Matters
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
              What Happens When Water Is Left Unattended
            </h2>
            <p className="mt-3 text-lg text-slate-600">
              Water damage progresses quickly. Calling early helps limit structural impact and
              keeps restoration straightforward.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {damageTimeline.map((item) => (
              <div
                key={item.time}
                className="rounded-2xl border border-slate-200 bg-mist p-6"
              >
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-pro shadow-sm">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.time}
                </div>
                <h3 className="mt-4 font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service areas */}
      <section className="bg-mist py-16 lg:py-24">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-pro">
                Service Areas
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
                Serving the Phoenix Metro Area
              </h2>
              <p className="mt-4 leading-relaxed text-slate-600">
                CTC Restoration is based at {BUSINESS.address.full}, in the heart of the Phoenix
                metro area. Phoenix homes and businesses face water damage from burst supply
                lines, appliance failures, roof leaks during monsoon season, and plumbing
                backups — and fast, informed action makes recovery easier.
              </p>
              <p className="mt-4 leading-relaxed text-slate-600">
                We serve communities across the Valley of the Sun. Find your city below to see
                the water damage restoration services available there.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl shadow-card">
              <img
                src="https://images.pexels.com/photos/15708056/pexels-photo-15708056.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Aerial view of the Arizona desert landscape surrounding the Phoenix metro area"
                className="h-72 w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="mt-10 grid gap-x-6 gap-y-3 rounded-2xl border border-slate-200 bg-white p-8 sm:grid-cols-2 lg:grid-cols-3">
            {CITIES.map((city) => (
              <Link
                key={city.slug}
                to={serviceCityPath('water-damage-restoration', city.slug)}
                className="text-sm font-medium text-pro transition-colors hover:text-pro-dark hover:underline"
              >
                Water Damage Restoration in {city.name}
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-500">
            See all locations on the{' '}
            <Link to="/service-areas" className="font-medium text-pro hover:underline">
              service areas page
            </Link>
            .
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-pro">How It Works</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
              Getting Help Is a Phone Call Away
            </h2>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="relative rounded-2xl border border-slate-200 p-7">
                <span className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-pro text-sm font-bold text-white">
                  {i + 1}
                </span>
                <step.icon className="mt-2 h-7 w-7 text-aqua" aria-hidden="true" />
                <h3 className="mt-3 font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-pro">FAQs</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {faqs.map((faq) => (
              <details key={faq.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-medium text-navy marker:content-['']">
                  {faq.q}
                  <Chevron />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-content">
          <CallNowCta
            heading="Need Water Damage Restoration Assistance?"
            body={`Call CTC Restoration at ${BUSINESS.phoneDisplay} and speak with our team about your property.`}
          />
        </div>
      </section>
    </>
  );
}

function Chevron() {
  return (
    <svg
      className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}
