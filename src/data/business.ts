export const BUSINESS = {
  name: 'CTC Restoration',
  legalName: 'CTC Restoration Services, LLC',
  category: 'Water Damage Restoration Service',
  phoneDisplay: '(602) 579-6119',
  phoneHref: 'tel:+16025796119',
  address: {
    street: '3145 N 33rd Ave',
    city: 'Phoenix',
    state: 'AZ',
    zip: '85017',
    full: '3145 N 33rd Ave, Phoenix, AZ 85017',
  },
  mapsListingUrl:
    'https://www.google.com/maps/search/?api=1&query=CTC+Restoration+3145+N+33rd+Ave+Phoenix+AZ+85017',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1693222.8547975104!2d-111.891768!3d34.016262950000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872b137878d77f07%3A0xb9e6be8a284c87be!2sCTC%20Restoration!5e0!3m2!1sen!2sin!4v1798467226021!5m2!1sen!2sin',
  siteUrl: 'https://www.ctcrestorationservice.com',
} as const;

export const VERIFIED_SERVICE = {
  name: 'Water Damage Restoration',
  slug: 'water-damage-restoration',
  path: '/water-damage-restoration-phoenix-az',
} as const;

export const PRIMARY_CITY = {
  name: 'Phoenix',
  slug: 'phoenix-az',
} as const;

export const MAPS_EMBED_QUERY =
  'CTC Restoration, 3145 N 33rd Ave, Phoenix, AZ 85017';

export function telHref(): string {
  return BUSINESS.phoneHref;
}
