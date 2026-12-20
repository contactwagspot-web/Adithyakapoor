export interface WeddingEventItem {
  id: string;
  title: string;
  dayLabel: string;
  dateDisplay: string;
  timeDisplay: string;
  location: string;
  attire: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export interface StoryMilestone {
  id: string;
  chapter: string;
  title: string;
  period: string;
  narrative: string;
  imageSrc: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  aspectClass: string;
}

export interface WeddingWish {
  id: string;
  name: string;
  relationship: string;
  message: string;
  createdAt: string;
}

export const OPENING_SEQUENCE = {
  totalFrames: 90,
  framePath: (indexOneBased: number): string =>
    `/assets/frames/frame_${String(indexOneBased).padStart(3, '0')}.jpg`,
  posterSrc: '/assets/frames/frame_001.jpg',
  finalFrameSrc: '/assets/wedding/card_settled.webp',
  nativeWidth: 720,
  nativeHeight: 1280,
};

/**
 * Centralized wedding configuration.
 * Couple names match the supplied invitation artwork verbatim.
 * Update the target date, event timings, and venue details here when finalized.
 */
export const WEDDING_CONFIG = {
  couple: {
    partnerOne: 'Aarav Sharma',
    partnerTwo: 'Diya Kapoor',
    shortNames: 'Aarav & Diya',
    invitationHeading: 'The Wedding Of',
    invitationSubline: 'You Are Cordially Invited',
    dateBadgeLabel: 'Wedding Date',
  },
  // Configurable wedding date used for the live countdown (update to your finalized date).
  date: {
    targetIso: '2027-02-14T18:00:00+05:30',
    displayLabel: 'Date To Be Announced',
    seasonNote: 'Save the date countdown (editable in wedding configuration)',
    isPlaceholderDate: true,
  },
  hero: {
    eyebrow: 'Together With Their Families',
    lead: 'We warmly invite you to share in our joy as we begin a lifelong chapter framed in love, grace, and enduring tradition.',
    portraitSrc: '/assets/wedding/card_settled.webp',
    portraitAlt: 'Aarav Sharma and Diya Kapoor wedding invitation resting inside a deep burgundy velvet envelope with satin ribbon and wax seal',
  },
  story: [
    {
      id: 'first-chapter',
      chapter: 'Chapter I',
      title: 'A Quiet Beginning',
      period: 'The First Meeting',
      narrative:
        'Some meetings arrive softly, without fanfare, yet carry the quiet certainty that everything familiar has just shifted into warmer light. Between unhurried conversations and shared laughter, an effortless bond took root.',
      imageSrc: '/assets/wedding/envelope_sealed.webp',
      imageAlt: 'Sealed burgundy velvet invitation envelope surrounded by crimson roses and silk',
    },
    {
      id: 'growing-together',
      chapter: 'Chapter II',
      title: 'Threads Woven Close',
      period: 'Seasons Shared',
      narrative:
        'Through changing seasons, family gatherings, and quiet evenings, friendship deepened into devotion. Every milestone felt richer side by side, bound with patience, kindness, and mutual respect.',
      imageSrc: '/src/assets/images/wedding_couple_hands_1797772891420.jpg',
      imageAlt: 'Bride in embroidered burgundy velvet and groom in ivory silk gently holding hands beneath warm hanging fairy lights',
    },
    {
      id: 'forever',
      chapter: 'Chapter III',
      title: 'The Promise Ahead',
      period: 'Forever Begins',
      narrative:
        'With grateful hearts and the blessings of those we hold dearest, we step forward together—ready to celebrate a union sealed with joy, timeless vows, and the warmth of your presence.',
      imageSrc: '/src/assets/images/wedding_rings_keepsake_1797772891086.jpg',
      imageAlt: 'Two classic gold wedding bands resting on a deep burgundy satin ribbon over warm ivory silk with glowing candles and roses',
    },
  ] satisfies StoryMilestone[],
  events: [
    {
      id: 'welcome-gathering',
      title: 'Welcome Soirée',
      dayLabel: 'Evening One',
      dateDisplay: 'Schedule To Be Announced',
      timeDisplay: 'Timing Forthcoming',
      location: 'Main Courtyard · Venue Confirmed Soon',
      attire: 'Ivory & Gold Traditional',
      description:
        'An intimate evening of floral garlands, warm candlelight, and joyous reunions welcoming family and dear friends from near and far.',
      imageSrc: '/src/assets/images/wedding_welcome_soiree_1797772890734.jpg',
      imageAlt: 'Candlelit wedding welcome courtyard with ivory canopies, suspended golden pendant lights, brass lanterns, and crimson roses',
    },
    {
      id: 'wedding-ceremony',
      title: 'The Wedding Ceremony',
      dayLabel: 'The Sacred Union',
      dateDisplay: 'Date To Be Announced',
      timeDisplay: 'Muhurat Forthcoming',
      location: 'Ceremonial Pavilion · Venue Confirmed Soon',
      attire: 'Royal Burgundy & Ivory',
      description:
        'Surrounded by crimson blooms and loved ones, Aarav Sharma and Diya Kapoor exchange their sacred vows and begin their journey as one.',
      imageSrc: '/src/assets/images/wedding_ceremony_mandap_1797772889960.jpg',
      imageAlt: 'Grand royal wedding ceremony pavilion draped in burgundy velvet and ivory silk with glowing hanging brass lanterns and rose petals',
    },
    {
      id: 'grand-reception',
      title: 'Candlelit Reception',
      dayLabel: 'Evening Celebration',
      dateDisplay: 'Date To Be Announced',
      timeDisplay: 'Evening Hours Forthcoming',
      location: 'Grand Ballroom · Venue Confirmed Soon',
      attire: 'Formal Evening Elegance',
      description:
        'A celebratory dinner and musical evening honoring the newlyweds with heartfelt toasts, fine dining, and cherished company.',
      imageSrc: '/src/assets/images/wedding_reception_table_1797772890636.jpg',
      imageAlt: 'Luxury reception banquet table dressed in ivory linen with crimson rose and white orchid centerpieces beneath warm golden chandeliers',
    },
  ] satisfies WeddingEventItem[],
  venue: {
    heading: 'Venue & Arrival',
    name: 'Celebration Venue To Be Announced',
    addressLines: [
      'Exact estate address and private entry details',
      'will be shared with confirmed guests shortly.',
    ],
    hospitalityNote:
      'Exact estate address, private valet guidance, and turn-by-turn directions will appear here once finalized.',
    // Leave mapUrl empty until a real venue address is provided — never fabricate addresses.
    mapUrl: '',
    showcaseImageSrc: '/src/assets/images/wedding_floral_arch_1797772890619.jpg',
    showcaseImageAlt: 'Grand stone estate entrance framed by a lush crimson and ivory floral archway and glowing hanging glass pendant lights',
  },
  gallery: [
    {
      id: 'g-1',
      title: 'The Royal Pavilion',
      caption: 'Ivory silk drapery, burgundy velvet, and glowing brass lanterns prepared for the vows.',
      src: '/src/assets/images/wedding_ceremony_mandap_1797772889960.jpg',
      alt: 'Luxury wedding ceremony pavilion illuminated by hanging brass lanterns and lined with rose petals',
      aspectClass: 'aspect-[9/16] md:col-span-1 md:row-span-2',
    },
    {
      id: 'g-2',
      title: 'Hand in Hand',
      caption: 'Embroidered wine-red velvet and ivory silk illuminated by warm hanging bokeh lights.',
      src: '/src/assets/images/wedding_couple_hands_1797772891420.jpg',
      alt: 'Close-up of bride and groom holding hands in burgundy velvet and ivory silk attire',
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'g-3',
      title: 'The Floral Archway',
      caption: 'Crimson roses, ivory blooms, and suspended pendant lights welcoming every guest at dusk.',
      src: '/src/assets/images/wedding_floral_arch_1797772890619.jpg',
      alt: 'Grand floral wedding archway with glowing hanging glass lanterns',
      aspectClass: 'aspect-square',
    },
    {
      id: 'g-4',
      title: 'Courtyard Soirée',
      caption: 'Evening canopies softly glowing with suspended golden bulbs and flickering floor lanterns.',
      src: '/src/assets/images/wedding_welcome_soiree_1797772890734.jpg',
      alt: 'Outdoor welcome soirée courtyard filled with hanging lights and red roses',
      aspectClass: 'aspect-[4/5]',
    },
    {
      id: 'g-5',
      title: 'Candlelit Banquet',
      caption: 'Gold flatware, crisp ivory linen, red roses, and white orchids beneath glowing chandeliers.',
      src: '/src/assets/images/wedding_reception_table_1797772890636.jpg',
      alt: 'Wedding reception dining table with crimson and ivory floral centerpiece and chandeliers',
      aspectClass: 'aspect-[4/5]',
    },
    {
      id: 'g-6',
      title: 'Rings & Ribbon',
      caption: 'Classic gold wedding bands resting along deep crimson satin and ivory silk.',
      src: '/src/assets/images/wedding_rings_keepsake_1797772891086.jpg',
      alt: 'Gold wedding rings on burgundy satin ribbon surrounded by red roses and warm candles',
      aspectClass: 'aspect-square',
    },
  ] satisfies GalleryPhoto[],
  initialWishes: [] as WeddingWish[],
  storageKeys: {
    rsvp: 'aarav_diya_rsvp_entry_v1',
    wishes: 'aarav_diya_wishes_v1',
  },
  footer: {
    quote: 'Two hearts, one timeless story, warmly illuminated by those we love.',
    closingNote: 'With love and gratitude,',
  },
};
