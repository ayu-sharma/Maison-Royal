/**
 * Central asset registry.
 *
 * Every image used across the site is named here so it can be swapped,
 * audited or migrated (e.g. to Cloudinary) from a single place.
 * Replace `unsplashUrl(...)` values with your own CDN URLs in production.
 */

const UNSPLASH = "https://images.unsplash.com";

/** Build an optimised Unsplash URL. */
export const unsplashUrl = (id: string, width = 1600) =>
  `${UNSPLASH}/${id}?auto=format&fit=crop&w=${width}&q=80`;

/* ── Shared / reused imagery ─────────────────────────────────────── */
const SHARED = {
  hotelFacade: unsplashUrl("photo-1571896349842-33c89424de2d", 2000),
  hotelExterior: unsplashUrl("photo-1564501049412-61c2a3083791", 2000),
  hotelLobby: unsplashUrl("photo-1445019980597-93fa8acb246c", 2000),
  heritageRoom: unsplashUrl("photo-1566073771259-6a8506099945", 1200),
  deluxeRoom: unsplashUrl("photo-1582719478250-c89cae4dc85b", 2000),
  suiteBedroom: unsplashUrl("photo-1571003123894-1f0594d2b5d9", 2000),
  guestRoom: unsplashUrl("photo-1618773928121-c32242e63f39", 2000),
  fineDining: unsplashUrl("photo-1414235077428-338989a2e8c0", 1600),
  restaurantInterior: unsplashUrl("photo-1517248135467-4c7edcad34c4", 2000),
  chefPortrait: unsplashUrl("photo-1577219491135-ce391730fb2c", 1000),
  barLounge: unsplashUrl("photo-1470337458703-46ad1756a187", 2000),
  ballroom: unsplashUrl("photo-1530103862676-de8c9debad1d", 2000),
  weddingCeremony: unsplashUrl("photo-1519225421980-715cb0215aed", 2000),
  weddingDecor: unsplashUrl("photo-1520250497591-112f2f40a3f4", 2000),
  eventCelebration: unsplashUrl("photo-1492684223066-81342ee5ff30", 2000),
  brandStory: unsplashUrl("photo-1542314831-068cd1dbfeeb", 2000),
} as const;

export const ASSETS = {
  /* Homepage hero background */
  hero: {
    home: SHARED.hotelFacade,
  },

  /* Inner page hero backgrounds */
  pageHero: {
    rooms: SHARED.deluxeRoom,
    restaurant: SHARED.restaurantInterior,
    bar: SHARED.barLounge,
    banquet: SHARED.ballroom,
    weddings: SHARED.weddingCeremony,
    events: SHARED.eventCelebration,
    gallery: SHARED.hotelExterior,
    offers: SHARED.brandStory,
    about: SHARED.brandStory,
    contact: SHARED.hotelLobby,
    amenities: SHARED.suiteBedroom,
    book: SHARED.guestRoom,
  },

  /* Homepage feature sections */
  home: {
    restaurant: SHARED.fineDining,
    banquet: unsplashUrl("photo-1530103862676-de8c9debad1d", 1200),
    weddingShowcase: SHARED.weddingCeremony,
    bar: unsplashUrl("photo-1470337458703-46ad1756a187", 1200),
  },

  /* About page */
  about: {
    heritage: SHARED.heritageRoom,
  },

  /* Restaurant page */
  restaurant: {
    chef: SHARED.chefPortrait,
  },

  /* Weddings page */
  weddings: {
    timeline: SHARED.weddingDecor,
  },

  /* Room galleries — keyed by room slug */
  rooms: {
    "standard-room": [
      unsplashUrl("photo-1631049307264-da0ec9d70304"),
      unsplashUrl("photo-1611892440504-42a792e24d32"),
      unsplashUrl("photo-1618773928121-c32242e63f39"),
    ],
    "deluxe-room": [
      unsplashUrl("photo-1566665797739-1674de7a421a"),
      unsplashUrl("photo-1582719478250-c89cae4dc85b"),
      unsplashUrl("photo-1631049035182-249067d7618e"),
    ],
    "premium-room": [
      unsplashUrl("photo-1582719508461-905c673771fd"),
      unsplashUrl("photo-1590490360182-c33d57733427"),
      unsplashUrl("photo-1560448204-e02f11c3d0e2"),
    ],
    "executive-room": [
      unsplashUrl("photo-1578683010236-d716f9a3f461"),
      unsplashUrl("photo-1591088398332-8a7791972843"),
      unsplashUrl("photo-1582719478250-c89cae4dc85b"),
    ],
    "family-suite": [
      unsplashUrl("photo-1560185007-cde436f6a4d0"),
      unsplashUrl("photo-1566195992011-5f6b21e539aa"),
      unsplashUrl("photo-1564013799919-ab600027ffc6"),
    ],
    "presidential-suite": [
      unsplashUrl("photo-1591088398332-8a7791972843"),
      unsplashUrl("photo-1578683010236-d716f9a3f461"),
      unsplashUrl("photo-1582719508461-905c673771fd"),
    ],
  },

  /* Restaurant menu dishes */
  menu: {
    truffleEggsRoyale: unsplashUrl("photo-1525351484163-7529414344d8"),
    saffronKheerBrulee: unsplashUrl("photo-1551024601-bec78aea704b"),
    tandooriLobster: unsplashUrl("photo-1559339352-11d035aa65de"),
    wildMushroomRisotto: unsplashUrl("photo-1476124369491-e7addf5db371"),
    roganJoshRoyale: unsplashUrl("photo-1631452180519-c014fe946bc7"),
    burrataHeirloom: unsplashUrl("photo-1505253716362-afaea1d3d1af"),
    chefsTastingPlatter: SHARED.fineDining,
    rosePistachioMousse: unsplashUrl("photo-1488477181946-6428a0291777"),
  },

  /* Bar & lounge drinks */
  cocktails: {
    maisonOldFashioned: unsplashUrl("photo-1514362545857-3bc16c4c7d1b"),
    royalSaffronSpritz: unsplashUrl("photo-1470337458703-46ad1756a187"),
    velvetNegroni: unsplashUrl("photo-1536935338788-846bb9981813"),
    midnightGarden: unsplashUrl("photo-1551024709-8f23befc6f87"),
    rareReserveFlight: unsplashUrl("photo-1569529465841-dfecdab7503b"),
    champagneRoyale: unsplashUrl("photo-1510812431401-41d2bd2722f3"),
  },

  /* Guest testimonial avatars */
  testimonials: {
    aaravDiya: unsplashUrl("photo-1494790108377-be9c29b29330", 200),
    rohanKapoor: unsplashUrl("photo-1500648767791-00dcc994a43e", 200),
    snehaIyer: unsplashUrl("photo-1438761681033-6461ffad8d80", 200),
    jamesWhitmore: unsplashUrl("photo-1507003211169-0a1dd7228f2d", 200),
  },

  /* Leadership team portraits */
  team: {
    vikramRathore: unsplashUrl("photo-1560250097-0b93528c311a", 600),
    ananyaDesai: unsplashUrl("photo-1573496359142-b8d87734a5a2", 600),
    arnaudLeclerc: unsplashUrl("photo-1577219491135-ce391730fb2c", 600),
    rheaKapoor: unsplashUrl("photo-1580489944761-15a19d654956", 600),
  },

  /* Banquet venues */
  banquet: {
    grandBallroom: SHARED.ballroom,
    conferenceHall: unsplashUrl("photo-1505373877841-8d25f7d46678"),
    gardenPavilion: unsplashUrl("photo-1464366400600-7168b8af9bc3"),
  },

  /* Seasonal offers */
  offers: {
    winterWedding: SHARED.weddingCeremony,
    weekendEscape: unsplashUrl("photo-1582719478250-c89cae4dc85b"),
    honeymoonBliss: unsplashUrl("photo-1591088398332-8a7791972843"),
    corporateAdvantage: unsplashUrl("photo-1517248135467-4c7edcad34c4"),
    festiveFamily: unsplashUrl("photo-1566195992011-5f6b21e539aa"),
    monsoonIndulgence: unsplashUrl("photo-1571003123894-1f0594d2b5d9"),
  },

  /* Gallery showcase */
  gallery: {
    hotelExterior: unsplashUrl("photo-1564501049412-61c2a3083791"),
    luxuryRoom: unsplashUrl("photo-1582719478250-c89cae4dc85b"),
    weddingMandap: unsplashUrl("photo-1519225421980-715cb0215aed"),
    diningHall: SHARED.fineDining,
    ballroomSetup: unsplashUrl("photo-1530103862676-de8c9debad1d"),
    eventStage: unsplashUrl("photo-1492684223066-81342ee5ff30"),
    platedDish: unsplashUrl("photo-1559339352-11d035aa65de"),
    cocktailBar: unsplashUrl("photo-1470337458703-46ad1756a187"),
    aerialView: unsplashUrl("photo-1469474968028-56623f02e42e"),
    suiteInterior: unsplashUrl("photo-1611892440504-42a792e24d32"),
    weddingTable: unsplashUrl("photo-1520250497591-112f2f40a3f4"),
    gourmetPlate: unsplashUrl("photo-1551218808-94e220e084d2"),
    grandFacade: unsplashUrl("photo-1571896349842-33c89424de2d"),
    restaurantHall: unsplashUrl("photo-1517248135467-4c7edcad34c4"),
    receptionDecor: unsplashUrl("photo-1530023367847-a683933f4172"),
    loungeNight: unsplashUrl("photo-1533174072545-7a4b6ad7a6c3"),
  },

  /* Brand */
  icon: "/favicon.ico",
} as const;

export type Assets = typeof ASSETS;
