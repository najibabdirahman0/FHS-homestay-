export type Lang = 'en' | 'bm';

export const IMAGES = {
  heroLiving:
    'https://res.cloudinary.com/qttvx9qg/image/upload/v1796307741/c303adec-243d-4363-9aa4-a1b0d3c858a2.png',
  masterSuite: '/src/assets/images/suite_bedroom_kl_1796305911585.jpg',
  organicPool: '/src/assets/images/arte_pool_garden_1796305912534.jpg',
  cloudLounge: '/src/assets/images/arte_cloud_lounge_1796305913073.jpg',
  hostPortrait: '/src/assets/images/host_portrait_editorial_1796305912893.jpg',
  klccSkyline: '/src/assets/images/klcc_skyline_twilight_1796305913024.jpg',
};

export interface SuiteCase {
  id: number;
  counter: string;
  name: string;
  spec: string;
  description: string;
  image: string;
}

export interface ServiceSlide {
  id: number;
  titlePrefix: string;
  titleItalic1: string;
  titleItalic2: string;
  description: string;
  image: string;
}

export interface HostSlide {
  id: number;
  name: string;
  position: string;
  description: string;
  bgImage: string;
  personImage: string;
}

export interface LocationTab {
  tab: string;
  title: string;
  officeName: string;
  description: string;
  mapLink: string;
  phone: string;
  email: string;
  address: string;
  bgImage: string;
}

export const COPY: Record<
  Lang,
  {
    preloader: {
      leftLead: string;
      rightLead: string;
      loadedExperience: string;
      percent: string;
      bookCta: string;
      navToggle: string;
      langLabel: string;
      navItems: { id: string; label: string }[];
    };
    hero: {
      title: string;
      subTitle: string;
      scaleTitle: string;
      scaleDescription: string;
    };
    about: {
      blockName: string;
      title: string;
      dragLabel: string;
      pillars: { badge: string; text: string }[];
    };
    stats: {
      stage1: {
        leftVal: string;
        leftDesc: string;
        centerVal: string;
        centerDesc: string;
        rightVal: string;
        rightDesc: string;
      };
      stage2: {
        leftVal: string;
        leftDesc: string;
        centerVal: string;
        centerDesc: string;
        rightVal: string;
        rightDesc: string;
      };
      centerDescriptions: string[];
      casesTitle: string;
      cases: SuiteCase[];
    };
    services: {
      blockName: string;
      soundLabel: string;
      soundPlayingLabel: string;
      cta: string;
      slides: ServiceSlide[];
    };
    whyChoose: {
      subTitle: string;
      title: string;
      benefits: { name: string; description: string }[];
    };
    highlights: {
      subTitle: string;
      title: string;
      description: string;
      cta: string;
      mobTitle1: string;
      mobTitle2: string;
      points: { title: string; description: string }[];
    };
    hosts: {
      prev: string;
      next: string;
      slides: HostSlide[];
    };
    contact: {
      title: string;
      subTitle: string;
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      send: string;
      sentTitle: string;
      sentSub: string;
      whatsappDirect: string;
      privacyNotePre: string;
      privacyLink: string;
      privacyNotePost: string;
    };
    locations: {
      showOnMap: string;
      tabs: LocationTab[];
    };
    footer: {
      klHeader: string;
      hostLabel: string;
      ratesHeader: string;
      ratesSub: string;
      channelsHeader: string;
      rulesHeader: string;
      rulesLinks: { label: string; href: string }[];
      rights: string;
    };
  }
> = {
  en: {
    preloader: {
      leftLead: 'looking for',
      rightLead: 'a signature stay?',
      loadedExperience: 'loaded experience',
      percent: 'percent',
      bookCta: "let's discuss",
      navToggle: 'navigation',
      langLabel: 'bm',
      navItems: [
        { id: 'introduction', label: 'introduction' },
        { id: 'about', label: 'about' },
        { id: 'suites', label: 'our suites' },
        { id: 'amenities', label: 'amenities' },
        { id: 'highlights', label: 'highlights' },
        { id: 'hosts', label: 'hosts' },
        { id: 'contact', label: 'booking' },
      ],
    },
    hero: {
      title: 'FHS Homestay',
      subTitle: 'where Kuala Lumpur feels like home',
      scaleTitle: 'We host stays that hit different. Your Kuala Lumpur sanctuary, curated.',
      scaleDescription:
        'Privately curated two-bedroom suites inside Arte Plus Jalan Ampang, blending resort-grade pools, sky gardens, and effortless 10-minute KLCC access.',
    },
    about: {
      blockName: 'About',
      title:
        'Boutique homestay collection nestled inside Arte Plus Jalan Ampang. Thoughtfully styled two-bedroom suites built for effortless city living, chill staycations, and main-character KL energy.',
      dragLabel: 'drag',
      pillars: [
        {
          badge: '2BR + 2BA',
          text: 'Spacious 900 sq ft layouts across Towers 1, 2 & 3 sleeping up to five guests comfortably',
        },
        {
          badge: '10 MIN KLCC',
          text: 'Three minutes to Gleneagles Hospital and ten minutes straight to KLCC & Bukit Bintang',
        },
        {
          badge: 'ARTE PLUS',
          text: 'Full resident access to the organic pool, Cloud Podium, Super Gym, and Swedish Garden',
        },
      ],
    },
    stats: {
      stage1: {
        leftVal: '900',
        leftDesc: 'Square feet of sunlit two-bedroom living space per suite',
        centerVal: '10m',
        centerDesc: 'Minutes by car to KLCC Twin Towers & city nightlife',
        rightVal: '3m',
        rightDesc: 'Minutes to Gleneagles Hospital & Jalan Ampang dining',
      },
      stage2: {
        leftVal: '5★',
        leftDesc: 'Guest-loved comfort with self check-in & fresh hotel linens',
        centerVal: '3',
        centerDesc: 'Private curated suites across Tower 1, Tower 2 & Tower 3',
        rightVal: '24/7',
        rightDesc: 'Fast Wi-Fi, Netflix 4K, and direct WhatsApp host support',
      },
      centerDescriptions: [
        'FHS Homestay began with one clear intention: turn Arte Plus Jalan Ampang residences into warm, design-forward sanctuaries that feel far more personal than a standard hotel.',
        'Managed directly by Farok and team, every two-bedroom unit pairs full kitchen freedom, washing machine convenience, and balcony skyline views with zero stiff check-in energy.',
        'Whether you are booking a Kuala Lumpur weekend reset, remote-work sprint, or family visit near Gleneagles, suites start from RM 200 per night with full resort access.',
      ],
      casesTitle: 'our suites',
      cases: [
        {
          id: 1,
          counter: '001',
          name: 'T1-40-02 Sky Suite',
          spec: '900 sq ft · RM 220/nt',
          description:
            'High-floor Tower 1 corner 2-bedroom suite with KL skyline balcony, queen beds, sofa bed, Netflix, and full kitchen.',
          image: IMAGES.heroLiving,
        },
        {
          id: 2,
          counter: '002',
          name: 'T2-11-02 Garden Loft',
          spec: '900 sq ft · RM 200/nt',
          description:
            'Serene 2-bedroom, 2-bathroom suite overlooking lush garden greenery with in-suite washer and high-speed Wi-Fi.',
          image: IMAGES.masterSuite,
        },
        {
          id: 3,
          counter: '003',
          name: 'T3-33A-07 Horizon',
          spec: '920 sq ft · RM 240/nt',
          description:
            'Elevated Tower 3 city-view sanctuary sleeping five guests comfortably, curated for friend groups and extended stays.',
          image: IMAGES.klccSkyline,
        },
        {
          id: 4,
          counter: '004',
          name: 'Organic Pool',
          spec: 'Level 6 · Resident',
          description:
            'Resort-style organic-shaped outdoor swimming pool framed by sculpted walkways and tropical palms.',
          image: IMAGES.organicPool,
        },
        {
          id: 5,
          counter: '005',
          name: 'Cloud Podium',
          spec: 'Sky Deck · Arte Plus',
          description:
            'Futuristic sculpted travertine sky lounge built for sunset golden hour and KL city light views.',
          image: IMAGES.cloudLounge,
        },
        {
          id: 6,
          counter: '006',
          name: 'Swedish Garden',
          spec: 'Terrace · Arte Plus',
          description:
            'Elevated Nordic-inspired botanical garden terrace ideal for morning iced lattes and quiet resets.',
          image: IMAGES.organicPool,
        },
        {
          id: 7,
          counter: '007',
          name: 'Super Gym',
          spec: 'Fitness · Resident',
          description:
            'Full-glass fitness studio equipped with cardio machines and free weights overlooking Jalan Ampang.',
          image: IMAGES.cloudLounge,
        },
        {
          id: 8,
          counter: '008',
          name: 'Sauna & Chill',
          spec: 'Wellness · Resident',
          description:
            'Private dry sauna and serene resident lounge spaces to decompress after exploring downtown KL.',
          image: IMAGES.masterSuite,
        },
      ],
    },
    services: {
      blockName: 'Our Amenities',
      soundLabel: 'ambient sound',
      soundPlayingLabel: 'chill mode on',
      cta: 'book a stay',
      slides: [
        {
          id: 1,
          titlePrefix: 'High-Speed Wi-Fi &',
          titleItalic1: 'Netflix',
          titleItalic2: 'Lounge',
          description:
            'Stream late-night comfort shows on a flat-screen TV with zero buffering and dedicated work-ready fiber Wi-Fi.',
          image: IMAGES.heroLiving,
        },
        {
          id: 2,
          titlePrefix: 'Full Kitchen &',
          titleItalic1: 'In-Suite',
          titleItalic2: 'Laundry',
          description:
            'Cook home meals, chill drinks in a full fridge, and pack lighter with your own private washing machine.',
          image: IMAGES.masterSuite,
        },
        {
          id: 3,
          titlePrefix: 'Organic Pool &',
          titleItalic1: 'Cloud',
          titleItalic2: 'Podium',
          description:
            'Complimentary resident access to Arte Plus’s iconic Cloud Podium, Swedish Garden, sauna, and Super Gym.',
          image: IMAGES.organicPool,
        },
      ],
    },
    whyChoose: {
      subTitle: 'Why Book Direct With FHS Homestay?',
      title: 'Direct rates, sky-garden vibes, and zero hassle',
      benefits: [
        {
          name: 'Direct WhatsApp booking',
          description: 'Message Farok directly at 018-9778279 with zero hidden platform markups.',
        },
        {
          name: 'Self check-in ease',
          description: 'Arrive smoothly from 3:00 PM to 10:00 PM with crystal-clear access steps.',
        },
        {
          name: 'Sleeps up to five',
          description: 'Two queen/double bedrooms plus living sofa bed for friends or family.',
        },
        {
          name: 'Resort-level facilities',
          description: 'Swim the organic pool, train at Super Gym, and unwind in the sauna.',
        },
        {
          name: 'Prime Ampang address',
          description: 'Three minutes to Gleneagles Hospital and ten minutes straight to KLCC.',
        },
      ],
    },
    highlights: {
      subTitle: 'Stay Highlights & Policies',
      title: 'From RM 200 per night with instant city access',
      description:
        'Every stay is transparent from first message to check-out. Suites across Towers 1, 2, and 3 accommodate up to five guests with air conditioning, water heater, and kitchen essentials included. Check-in runs 3:00 PM – 10:00 PM with relaxed check-out from 8:00 AM – 12:00 PM and a simple MYR 100 refundable security deposit.',
      cta: 'book a stay',
      mobTitle1: 'homestay',
      mobTitle2: '[KL]',
      points: [
        {
          title: 'MYR 200+',
          description: 'Starting nightly rate across Towers 1, 2 & 3 with full Arte Plus pool and gym access.',
        },
        {
          title: '5 Guests',
          description: 'Two spacious bedrooms, two bathrooms, and a comfortable living-room sofa bed.',
        },
        {
          title: '3PM – 12PM',
          description: 'Check-in from 3:00 PM to 10:00 PM; unhurried morning check-out until 12:00 PM.',
        },
      ],
    },
    hosts: {
      prev: 'prev',
      next: 'next',
      slides: [
        {
          id: 1,
          name: 'Farok — Host',
          position: 'Founder & Lead Host, FHS',
          description:
            'Hospitality-first KL host on WhatsApp (+60 18-977 8279) ensuring every suite is spotless, stocked, and ready before you land.',
          bgImage: IMAGES.klccSkyline,
          personImage: IMAGES.hostPortrait,
        },
        {
          id: 2,
          name: 'Arte Plus Pod',
          position: '24/7 Tower Security & Access',
          description:
            'Round-the-clock residence security, seamless digital key collection, and private resident entry to the Cloud Podium and pool.',
          bgImage: IMAGES.organicPool,
          personImage: IMAGES.cloudLounge,
        },
        {
          id: 3,
          name: 'KL Insider',
          position: 'Staycation & Medical Stays',
          description:
            'Curated neighborhood recs from Jalan Ampang cafes and late-night nasi lemak to quick Gleneagles & KLCC routes.',
          bgImage: IMAGES.heroLiving,
          personImage: IMAGES.masterSuite,
        },
      ],
    },
    contact: {
      title: 'Ready to Lock In Your KL Stay?',
      subTitle: 'Drop your dates and our host will reply on WhatsApp ASAP.',
      nameLabel: 'Name',
      namePlaceholder: 'type your name...',
      phoneLabel: 'Phone / WhatsApp',
      phonePlaceholder: 'type your phone number...',
      messageLabel: 'Check-in dates & guests',
      messagePlaceholder: 'type your dates & tower preference...',
      send: 'Send',
      sentTitle: 'Inquiry received — see you in KL!',
      sentSub: 'Farok will reach out shortly. Need instant confirmation?',
      whatsappDirect: 'Chat on WhatsApp 018-9778279',
      privacyNotePre: 'By sending your inquiry, you agree to our ',
      privacyLink: 'house rules & MYR 100 deposit policy',
      privacyNotePost: '. Your contact details stay strictly private.',
    },
    locations: {
      showOnMap: 'Show on map',
      tabs: [
        {
          tab: 'Arte Plus',
          title: 'Private Suites at Jalan Ampang',
          officeName: 'Arte Plus KL',
          description:
            'Jalan Bemban, off Jalan Ampang, Kampung Datuk Keramat, 55000 Kuala Lumpur — home to Towers 1, 2 & 3, the Cloud Podium, and the Floating Fantasy Garden.',
          mapLink: 'https://maps.google.com/?q=Arte+Plus+Jalan+Ampang+Kuala+Lumpur',
          phone: '+60 18-977 8279',
          email: 'fhshomestay.blogspot.com',
          address: 'Arte Plus, Jalan Bemban, Off Jalan Ampang, 55000 Kuala Lumpur, Malaysia',
          bgImage: IMAGES.organicPool,
        },
        {
          tab: 'KLCC & Nearby',
          title: '10 Minutes to Petronas Towers',
          officeName: 'Ampang & KLCC',
          description:
            'Three minutes from Gleneagles Hospital Kuala Lumpur and ten minutes to Suria KLCC, Pavilion malls, and embassy row along Jalan Ampang.',
          mapLink: 'https://maps.google.com/?q=Petronas+Twin+Towers+Kuala+Lumpur',
          phone: '+60 18-977 8279',
          email: 'fhshomestay.blogspot.com',
          address: '10 min drive to KLCC · 3 min drive to Gleneagles Hospital KL',
          bgImage: IMAGES.klccSkyline,
        },
      ],
    },
    footer: {
      klHeader: 'Kuala Lumpur, MY',
      hostLabel: 'Host · Farok',
      ratesHeader: 'Rates & Hours',
      ratesSub: 'From RM 200 / night',
      channelsHeader: 'Booking & Social',
      rulesHeader: 'House Rules',
      rulesLinks: [
        { label: 'FHS Blogspot', href: 'https://fhshomestay.blogspot.com/' },
        { label: 'Deposit Policy (MYR 100)', href: '#contact' },
      ],
      rights: '© 2026 FHS Homestay. All rights reserved.',
    },
  },
  bm: {
    preloader: {
      leftLead: 'mencari',
      rightLead: 'penginapan santai?',
      loadedExperience: 'pengalaman sedia',
      percent: 'peratus',
      bookCta: 'mari berbincang',
      navToggle: 'navigasi',
      langLabel: 'en',
      navItems: [
        { id: 'introduction', label: 'pengenalan' },
        { id: 'about', label: 'tentang kami' },
        { id: 'suites', label: 'unit suite' },
        { id: 'amenities', label: 'kemudahan' },
        { id: 'highlights', label: 'sorotan' },
        { id: 'hosts', label: 'hos' },
        { id: 'contact', label: 'tempahan' },
      ],
    },
    hero: {
      title: 'FHS Homestay',
      subTitle: 'keselesaan sebenar di Kuala Lumpur',
      scaleTitle: 'Penginapan dengan aura berbeza. Ruang santai Kuala Lumpur anda.',
      scaleDescription:
        'Suite dua bilik tidur eksklusif di Arte Plus Jalan Ampang, menggabungkan kolam renang resort, taman langit, dan akses 10 minit ke KLCC.',
    },
    about: {
      blockName: 'Tentang',
      title:
        'Koleksi homestay butik di Arte Plus Jalan Ampang. Suite dua bilik yang bergaya untuk percutian bandar, staycation tenang, dan gaya hidup KL yang selesa.',
      dragLabel: 'seret',
      pillars: [
        {
          badge: '2BR + 2BA',
          text: 'Ruang luas 900 kaki persegi di Menara 1, 2 & 3 untuk sehingga lima tetamu',
        },
        {
          badge: '10 MIN KLCC',
          text: 'Tiga minit ke Hospital Gleneagles dan sepuluh minit terus ke KLCC',
        },
        {
          badge: 'ARTE PLUS',
          text: 'Akses penuh ke kolam organik, Cloud Podium, Super Gym, dan Swedish Garden',
        },
      ],
    },
    stats: {
      stage1: {
        leftVal: '900',
        leftDesc: 'Kaki persegi ruang tamu dan dua bilik tidur yang selesa',
        centerVal: '10m',
        centerDesc: 'Minit pemanduan terus ke Menara Berkembar KLCC',
        rightVal: '3m',
        rightDesc: 'Minit ke Hospital Gleneagles & restoran Jalan Ampang',
      },
      stage2: {
        leftVal: '5★',
        leftDesc: 'Keselesaan tetamu dengan daftar masuk kendiri & linen segar',
        centerVal: '3',
        centerDesc: 'Suite pilihan di Menara 1, Menara 2 & Menara 3',
        rightVal: '24/7',
        rightDesc: 'Wi-Fi pantas, Netflix 4K, dan sokongan hos melalui WhatsApp',
      },
      centerDescriptions: [
        'FHS Homestay bermula dengan satu misi jelas: menjadikan kediaman Arte Plus Jalan Ampang ruang rehat moden yang lebih mesra berbanding hotel biasa.',
        'Dikelolakan secara terus oleh Farok dan pasukan, setiap unit dua bilik lengkap dengan dapur memasak, mesin basuh, serta pemandangan balkoni bandar.',
        'Sama ada untuk staycation hujung minggu, kerja jarak jauh, atau lawatan keluarga ke Gleneagles, kadar bermula dari RM 200 semalam.',
      ],
      casesTitle: 'unit kami',
      cases: [
        {
          id: 1,
          counter: '001',
          name: 'T1-40-02 Sky Suite',
          spec: '900 kps · RM 220/mlm',
          description: 'Suite tingkat tinggi Menara 1 dengan balkoni pemandangan KL, katil queen, sofa bed, Netflix, dan dapur lengkap.',
          image: IMAGES.heroLiving,
        },
        {
          id: 2,
          counter: '002',
          name: 'T2-11-02 Garden Loft',
          spec: '900 kps · RM 200/mlm',
          description: 'Unit 2 bilik tidur & 2 bilik air menghadap taman hijau dengan mesin basuh dan Wi-Fi percuma.',
          image: IMAGES.masterSuite,
        },
        {
          id: 3,
          counter: '003',
          name: 'T3-33A-07 Horizon',
          spec: '920 kps · RM 240/mlm',
          description: 'Ruang mewah Menara 3 untuk lima tetamu lengkap dengan ruang kerja dan ruang tamu moden.',
          image: IMAGES.klccSkyline,
        },
        {
          id: 4,
          counter: '004',
          name: 'Kolam Organik',
          spec: 'Aras 6 · Residen',
          description: 'Kolam renang luar berbentuk organik dikelilingi landskap tropika yang menenangkan.',
          image: IMAGES.organicPool,
        },
        {
          id: 5,
          counter: '005',
          name: 'Cloud Podium',
          spec: 'Dek Langit · Arte Plus',
          description: 'Ruang santai ikonik menghadap lampu bandar Kuala Lumpur pada waktu senja.',
          image: IMAGES.cloudLounge,
        },
        {
          id: 6,
          counter: '006',
          name: 'Swedish Garden',
          spec: 'Taman · Arte Plus',
          description: 'Taman bertingkat berkonsepkan Nordic sesuai untuk kopi pagi dan rehat santai.',
          image: IMAGES.organicPool,
        },
        {
          id: 7,
          counter: '007',
          name: 'Super Gym',
          spec: 'Kecergasan · Residen',
          description: 'Gimnasium kaca penuh dengan peralatan kardio dan beban menghadap Jalan Ampang.',
          image: IMAGES.cloudLounge,
        },
        {
          id: 8,
          counter: '008',
          name: 'Sauna & Spa',
          spec: 'Relaksasi · Residen',
          description: 'Sauna kering dan ruang rehat eksklusif untuk menyegarkan badan selepas seharian di KL.',
          image: IMAGES.masterSuite,
        },
      ],
    },
    services: {
      blockName: 'Kemudahan Kami',
      soundLabel: 'muzik santai',
      soundPlayingLabel: 'mod santai aktif',
      cta: 'tempah sekarang',
      slides: [
        {
          id: 1,
          titlePrefix: 'Wi-Fi Pantas &',
          titleItalic1: 'Netflix',
          titleItalic2: 'Santai',
          description: 'Tonton siri kegemaran anda di TV skrin rata dengan sambungan internet tanpa gangguan.',
          image: IMAGES.heroLiving,
        },
        {
          id: 2,
          titlePrefix: 'Dapur Lengkap &',
          titleItalic1: 'Mesin',
          titleItalic2: 'Basuh',
          description: 'Masak hidangan ringan, simpan minuman sejuk, dan basuh pakaian dengan selesa dalam unit.',
          image: IMAGES.masterSuite,
        },
        {
          id: 3,
          titlePrefix: 'Kolam Organik &',
          titleItalic1: 'Cloud',
          titleItalic2: 'Podium',
          description: 'Akses percuma ke Cloud Podium, Swedish Garden, sauna, dan Super Gym Arte Plus.',
          image: IMAGES.organicPool,
        },
      ],
    },
    whyChoose: {
      subTitle: 'Mengapa Pilih FHS Homestay?',
      title: 'Kadar terus, suasana taman langit, dan mudah',
      benefits: [
        {
          name: 'Tempahan WhatsApp terus',
          description: 'Hubungi Farok di 018-9778279 tanpa caj tersembunyi.',
        },
        {
          name: 'Daftar masuk kendiri',
          description: 'Masuk lancar antara 3:00 PTG hingga 10:00 MLM dengan panduan jelas.',
        },
        {
          name: 'Muat hingga lima tetamu',
          description: 'Dua bilik tidur serta katil sofa ruang tamu untuk keluarga atau rakan.',
        },
        {
          name: 'Fasiliti bertaraf resort',
          description: 'Nikmati kolam organik, Super Gym, dan sauna sepanjang penginapan.',
        },
        {
          name: 'Lokasi strategik Ampang',
          description: 'Tiga minit ke Gleneagles dan sepuluh minit terus ke KLCC.',
        },
      ],
    },
    highlights: {
      subTitle: 'Sorotan & Polisi',
      title: 'Dari RM 200 semalam dengan akses bandar pantas',
      description:
        'Setiap tempahan telus dari mesej pertama hingga daftar keluar. Unit di Menara 1, 2 dan 3 memuatkan sehingga lima tetamu dengan penyaman udara, pemanas air, dan dapur lengkap. Daftar masuk 3:00 PTG – 10:00 MLM; daftar keluar 8:00 PG – 12:00 TGH dengan deposit boleh dipulangkan RM 100.',
      cta: 'tempah sekarang',
      mobTitle1: 'homestay',
      mobTitle2: '[KL]',
      points: [
        {
          title: 'RM 200+',
          description: 'Kadar semalam bermula untuk suite di Menara 1, 2 & 3 termasuk akses kolam & gim.',
        },
        {
          title: '5 Tetamu',
          description: 'Dua bilik tidur luas, dua bilik air, dan katil sofa yang selesa.',
        },
        {
          title: '3PTG – 12TGH',
          description: 'Daftar masuk 3:00 PTG – 10:00 MLM; daftar keluar tenang sehingga 12:00 TGH.',
        },
      ],
    },
    hosts: {
      prev: 'sebelum',
      next: 'seterusnya',
      slides: [
        {
          id: 1,
          name: 'Farok — Hos',
          position: 'Pengasas & Hos Utama, FHS',
          description:
            'Hos mesra anda di WhatsApp (+60 18-977 8279) yang memastikan setiap unit bersih, kemas, dan sedia sebelum ketibaan.',
          bgImage: IMAGES.klccSkyline,
          personImage: IMAGES.hostPortrait,
        },
        {
          id: 2,
          name: 'Arte Plus Pod',
          position: 'Keselamatan & Akses 24/7',
          description:
            'Kawalan keselamatan 24 jam, pengambilan kunci mudah, dan akses residen ke Cloud Podium serta kolam renang.',
          bgImage: IMAGES.organicPool,
          personImage: IMAGES.cloudLounge,
        },
        {
          id: 3,
          name: 'Tip Bandar KL',
          position: 'Staycation & Lawatan Perubatan',
          description:
            'Cadangan kafe Jalan Ampang, makanan malam tempatan, dan laluan pantas ke Gleneagles serta KLCC.',
          bgImage: IMAGES.heroLiving,
          personImage: IMAGES.masterSuite,
        },
      ],
    },
    contact: {
      title: 'Sedia Tempah Penginapan KL Anda?',
      subTitle: 'Hantar tarikh anda dan hos kami akan balas di WhatsApp segera.',
      nameLabel: 'Nama',
      namePlaceholder: 'taip nama anda...',
      phoneLabel: 'Telefon / WhatsApp',
      phonePlaceholder: 'taip nombor telefon anda...',
      messageLabel: 'Tarikh & bilangan tetamu',
      messagePlaceholder: 'taip tarikh masuk & unit pilihan...',
      send: 'Hantar',
      sentTitle: 'Pertanyaan diterima — jumpa di KL!',
      sentSub: 'Farok akan hubungi anda sebentar lagi. Mahu pengesahan segera?',
      whatsappDirect: 'WhatsApp Terus 018-9778279',
      privacyNotePre: 'Dengan menghantar pertanyaan ini, anda bersetuju dengan ',
      privacyLink: 'peraturan rumah & polisi deposit RM 100',
      privacyNotePost: '. Maklumat anda kekal sulit.',
    },
    locations: {
      showOnMap: 'Lihat di peta',
      tabs: [
        {
          tab: 'Arte Plus',
          title: 'Suite Peribadi di Jalan Ampang',
          officeName: 'Arte Plus KL',
          description:
            'Jalan Bemban, off Jalan Ampang, Kampung Datuk Keramat, 55000 Kuala Lumpur — Menara 1, 2 & 3 bersama Cloud Podium dan Floating Fantasy Garden.',
          mapLink: 'https://maps.google.com/?q=Arte+Plus+Jalan+Ampang+Kuala+Lumpur',
          phone: '+60 18-977 8279',
          email: 'fhshomestay.blogspot.com',
          address: 'Arte Plus, Jalan Bemban, Off Jalan Ampang, 55000 Kuala Lumpur, Malaysia',
          bgImage: IMAGES.organicPool,
        },
        {
          tab: 'KLCC & Sekitar',
          title: '10 Minit ke Menara Petronas',
          officeName: 'Ampang & KLCC',
          description:
            'Tiga minit dari Hospital Gleneagles Kuala Lumpur dan sepuluh minit ke Suria KLCC, Pavilion, dan deretan restoran Jalan Ampang.',
          mapLink: 'https://maps.google.com/?q=Petronas+Twin+Towers+Kuala+Lumpur',
          phone: '+60 18-977 8279',
          email: 'fhshomestay.blogspot.com',
          address: '10 min memandu ke KLCC · 3 min ke Hospital Gleneagles KL',
          bgImage: IMAGES.klccSkyline,
        },
      ],
    },
    footer: {
      klHeader: 'Kuala Lumpur, MY',
      hostLabel: 'Hos · Farok',
      ratesHeader: 'Kadar & Masa',
      ratesSub: 'Dari RM 200 / malam',
      channelsHeader: 'Saluran Tempahan',
      rulesHeader: 'Polisi',
      rulesLinks: [
        { label: 'Blogspot Rasmi FHS', href: 'https://fhshomestay.blogspot.com/' },
        { label: 'Polisi Deposit (RM 100)', href: '#contact' },
      ],
      rights: '© 2026 FHS Homestay. Hak cipta terpelihara.',
    },
  },
};
