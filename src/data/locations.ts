// All eight shacks, parsed from the current /locations page.
// Tracking params (srsltid, cursor, sc) were removed from delivery links; the doubled query string on the
// South Overland Park DoorDash link was fixed; the Lee's Summit Uber Eats link now opens in delivery mode.
import type { ImageMetadata } from 'astro';

export interface DayHours {
  /** 24h, e.g. "11:00" */
  open: string;
  close: string;
}
export interface Hours {
  monFri: DayHours;
  sat: DayHours;
  sun: DayHours;
}
export interface Location {
  id: string;
  /** Display name used everywhere on the site. */
  name: string;
  /** Short label for compact UI (pickers, chips). */
  shortName: string;
  /** Extra neighbourhood note, if any. */
  note?: string;
  address: { street: string; city: string; state: string; zip: string };
  phone: string;
  hours: Hours;
  /** file name in src/assets/locations */
  image: string;
  imageAlt: string;
  links: {
    pickup?: string;
    ubereats?: string;
    doordash?: string;
    grubhub?: string;
    catering: string;
  };
}

const CATERING = 'https://longboards.flexcateringhq.com/';
const HOURS_STANDARD: Hours = {
  monFri: { open: '11:00', close: '20:30' },
  sat: { open: '11:00', close: '20:00' },
  sun: { open: '11:00', close: '15:00' },
};
const HOURS_LAWRENCE: Hours = {
  monFri: { open: '11:00', close: '21:00' },
  sat: { open: '11:00', close: '20:00' },
  sun: { open: '11:00', close: '16:00' },
};

const images = import.meta.glob<{ default: ImageMetadata }>('../assets/locations/*.{jpg,jpeg}', { eager: true });
export function locationImage(file: string): ImageMetadata {
  const m = images[`../assets/locations/${file}`];
  if (!m) throw new Error(`Missing location image: ${file}`);
  return m.default;
}

export const locations: Location[] = [
  {
    id: "lawrence",
    name: "Lawrence, KS",
    shortName: "Lawrence",
    address: { street: "2540 Iowa St, Suite N", city: "Lawrence", state: "KS", zip: "66046" },
    phone: "785-424-7086",
    hours: HOURS_LAWRENCE,
    image: "1000008460.jpeg",
    imageAlt: "Longboards Wraps & Bowls storefront in Lawrence, KS",
    links: {
      pickup: "https://order.toasttab.com/online/longboards-wraps-bowls-lawrence",
      ubereats: "https://www.ubereats.com/store/longboards-wraps-and-bowls-lawrence/2x2zK87-VZWcbg0KyXyMvw",
      doordash: "https://www.doordash.com/store/longboards-lawrence-35457699/76355347/?pickup=false",
      grubhub: "https://www.grubhub.com/restaurant/longboards-wraps-and-bowls-2540-iowa-st-lawrence/12075784",
      catering: CATERING,
    },
  },
  {
    id: "kansas-city-north-oak",
    name: "Kansas City, MO (North Oak)",
    shortName: "North Oak",
    note: "Gladstone area",
    address: { street: "6269 North Oak Trafficway", city: "Kansas City", state: "MO", zip: "64118" },
    phone: "816-454-0008",
    hours: HOURS_STANDARD,
    image: "noak2.jpg",
    imageAlt: "Longboards Wraps & Bowls storefront in Kansas City, MO (North Oak)",
    links: {
      pickup: "https://www.toasttab.com/longborads-wraps-n-oak-6269-north-oak-trafficway",
      ubereats: "https://www.ubereats.com/store/longboards-wraps-%26-bowls-north-oak-trafficway/_BGZ_2bnUHm4QJ2rO0CKFA?diningMode=DELIVERY",
      doordash: "https://order.online/store/longboards-kansas-city-191390/?hideModal=true&pickup=true",
      grubhub: "https://www.grubhub.com/restaurant/longboards-6269-north-oak-trafficway-kansas-city/2031604",
      catering: CATERING,
    },
  },
  {
    id: "south-overland-park",
    name: "South Overland Park, KS (135th St)",
    shortName: "South Overland Park",
    address: { street: "8150 W 135th St", city: "Overland Park", state: "KS", zip: "66223" },
    phone: "913-217-7184",
    hours: HOURS_STANDARD,
    image: "img_4294-2.jpg",
    imageAlt: "Longboards Wraps & Bowls storefront in South Overland Park, KS (135th St)",
    links: {
      pickup: "https://order.toasttab.com/online/longboards-wraps-south-op-8150-west-135th-street",
      ubereats: "https://www.ubereats.com/store/longboards-wraps-%26-bowls/ejZ1jx3JUB2YUUd-ptNHrA?diningMode=DELIVERY",
      doordash: "https://order.online/store/longboards-overland-park-30074799/?hideModal=true&pickup=true",
      catering: CATERING,
    },
  },
  {
    id: "overland-park",
    name: "Overland Park, KS (95th St)",
    shortName: "Overland Park",
    address: { street: "8775 W. 95th St", city: "Overland Park", state: "KS", zip: "66212" },
    phone: "913-296-7063",
    hours: HOURS_STANDARD,
    image: "overland-park3.jpg",
    imageAlt: "Longboards Wraps & Bowls storefront in Overland Park, KS (95th St)",
    links: {
      pickup: "https://order.toasttab.com/online/longboards-wraps-op-8775-w-95th-st",
      ubereats: "https://www.ubereats.com/store/longboards-overland-park/B0UQuaM8UgKsKOUDhQ0WuQ?diningMode=DELIVERY",
      doordash: "https://order.online/store/longboards-overland-park-23063716/?hideModal=true&pickup=true",
      catering: CATERING,
    },
  },
  {
    id: "liberty",
    name: "Liberty, MO",
    shortName: "Liberty",
    address: { street: "1173 West Kansas Street", city: "Liberty", state: "MO", zip: "64068" },
    phone: "816-407-9528",
    hours: HOURS_STANDARD,
    image: "liberty2.jpg",
    imageAlt: "Longboards Wraps & Bowls storefront in Liberty, MO",
    links: {
      pickup: "https://www.toasttab.com/longboards-wraps-liberty-1173-w-kansas-street",
      ubereats: "https://www.ubereats.com/store/longboards-wraps-%26-bowls-liberty-mo/_DWuPjkjX1aCingNfyrBbA?diningMode=DELIVERY",
      doordash: "https://order.online/store/longboards-liberty-186881/?hideModal=true&pickup=true",
      grubhub: "https://www.grubhub.com/restaurant/longboards-wraps--bowls-1173-w-kansas-st-liberty/2031276",
      catering: CATERING,
    },
  },
  {
    id: "mission",
    name: "Mission, KS",
    shortName: "Mission",
    address: { street: "5415 Johnson Dr", city: "Mission", state: "KS", zip: "66205" },
    phone: "913-236-2523",
    hours: HOURS_STANDARD,
    image: "mission2.jpg",
    imageAlt: "Longboards Wraps & Bowls storefront in Mission, KS",
    links: {
      pickup: "https://www.toasttab.com/longboards-wraps-mission-5415-johnson-drive",
      ubereats: "https://www.ubereats.com/store/longboards-wraps-%26-bowls-mission-ks/1VQ0D_MjUX-efaXHkw_L5A?diningMode=DELIVERY",
      doordash: "https://order.online/store/longboards-mission-1203684/?hideModal=true&pickup=true",
      grubhub: "https://www.grubhub.com/restaurant/longboards-wraps--bowls-5415-johnson-dr-mission/2031816",
      catering: CATERING,
    },
  },
  {
    id: "lees-summit",
    name: "Lee's Summit, MO",
    shortName: "Lee's Summit",
    address: { street: "506M SE MO 291 HWY", city: "Lee's Summit", state: "MO", zip: "64063" },
    phone: "816-875-6192",
    hours: HOURS_STANDARD,
    image: "lees-summit3.jpg",
    imageAlt: "Longboards Wraps & Bowls storefront in Lee's Summit, MO",
    links: {
      pickup: "https://www.toasttab.com/longboards-wraps-lees-summit-506m-se-mo-291-hwy",
      ubereats: "https://www.ubereats.com/store/longboards-wraps-%26-bowls-lees-summit-mo/RrppgtyqVTuzlAuIi6g50Q?diningMode=DELIVERY",
      doordash: "https://order.online/store/longboards-lee%27s-summit-186893/?hideModal=true&pickup=true",
      grubhub: "https://www.grubhub.com/restaurant/longboards-506-se-missouri-291-hwy-lees-summit/2377541",
      catering: CATERING,
    },
  },
  {
    id: "st-joseph",
    name: "St. Joseph, MO",
    shortName: "St. Joseph",
    address: { street: "106 S 7th St", city: "St. Joseph", state: "MO", zip: "64501" },
    phone: "816-866-3840",
    hours: HOURS_STANDARD,
    image: "stjoe2.jpg",
    imageAlt: "Longboards Wraps & Bowls storefront in St. Joseph, MO",
    links: {
      pickup: "https://www.toasttab.com/longboards-wraps-st-joe-106-s-7th-st",
      doordash: "https://order.online/store/longboards-saint-joseph-492863/?hideModal=true&pickup=true",
      grubhub: "https://www.grubhub.com/restaurant/longboards-wraps--bowls-106-s-7th-st-saint-joseph/1944288",
      catering: CATERING,
    },
  },
];

export function fullAddress(l: Location): string {
  const a = l.address;
  return `${a.street}, ${a.city}, ${a.state} ${a.zip}`;
}

/** Google Maps link built from the street address, so every store gets a correct one. */
export function mapsUrl(l: Location): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Longboards Wraps & Bowls, ${fullAddress(l)}`)}`;
}

export function telHref(phone: string): string {
  return `tel:+1${phone.replace(/\D/g, '')}`;
}

export function hoursRows(h: Hours): { days: string; label: string }[] {
  const f = (t: string) => {
    const [hh, mm] = t.split(':').map(Number);
    const ap = hh >= 12 ? 'pm' : 'am';
    return `${((hh + 11) % 12) + 1}:${String(mm).padStart(2, '0')} ${ap}`;
  };
  const r = (d: DayHours) => `${f(d.open)} \u2013 ${f(d.close)}`;
  return [
    { days: 'Mon \u2013 Fri', label: r(h.monFri) },
    { days: 'Sat', label: r(h.sat) },
    { days: 'Sun', label: r(h.sun) },
  ];
}
