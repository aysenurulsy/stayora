// Centralized geographic coordinates for all 8 Stayora destinations and 50 hotels.
// Verified coordinates were retrieved via OpenStreetMap Nominatim.
// Hotels without a verified exact building coordinate intentionally fall back
// to their city center with precision: 'city-approximate' (no random/invented coordinates).

export const CITY_COORDINATES = {
  İstanbul: {
    lat: 41.0082,
    lng: 28.9784,
    zoom: 12,
    label: 'İstanbul, Türkiye',
  },
  Antalya: {
    lat: 36.8625,
    lng: 30.945,
    zoom: 11,
    label: 'Antalya, Türkiye',
  },
  Kapadokya: {
    lat: 38.6431,
    lng: 34.8289,
    zoom: 11,
    label: 'Kapadokya, Türkiye',
  },
  Bodrum: {
    lat: 37.095,
    lng: 27.4305,
    zoom: 11,
    label: 'Bodrum, Türkiye',
  },
  Roma: {
    lat: 41.9028,
    lng: 12.4964,
    zoom: 13,
    label: 'Roma, İtalya',
  },
  Paris: {
    lat: 48.8656,
    lng: 2.315,
    zoom: 13,
    label: 'Paris, Fransa',
  },
  Dubai: {
    lat: 25.1412,
    lng: 55.1852,
    zoom: 11,
    label: 'Dubai, Birleşik Arap Emirlikleri',
  },
  Barcelona: {
    lat: 41.3874,
    lng: 2.1745,
    zoom: 13,
    label: 'Barcelona, İspanya',
  },
};

export const HOTEL_COORDINATES = {
  // ================= İSTANBUL (10/10 Verified) =================
  'four-seasons-hotel-istanbul-at-sultanahmet': {
    lat: 41.006538,
    lng: 28.980211,
    precision: 'verified',
    nearby: ['Ayasofya Camii', 'Sultanahmet Meydanı', 'Topkapı Sarayı'],
  },
  'four-seasons-hotel-istanbul-at-the-bosphorus': {
    lat: 41.045534,
    lng: 29.018508,
    precision: 'verified',
    nearby: ['İstanbul Boğazı', 'Beşiktaş İskelesi', 'Yıldız Parkı'],
  },
  'ciragan-palace-kempinski-istanbul': {
    lat: 41.044444,
    lng: 29.016629,
    precision: 'verified',
    nearby: ['Yıldız Parkı', 'Ortaköy Meydanı', 'İstanbul Boğazı'],
  },
  'the-peninsula-istanbul': {
    lat: 41.02295,
    lng: 28.978156,
    precision: 'verified',
    nearby: ['Galataport İstanbul', 'İstanbul Modern', 'Galata Kulesi'],
  },
  'shangri-la-bosphorus-istanbul': {
    lat: 41.040594,
    lng: 29.005154,
    precision: 'verified',
    nearby: ['Dolmabahçe Sarayı', 'İstanbul Deniz Müzesi', 'Beşiktaş İskelesi'],
  },
  'the-st-regis-istanbul': {
    lat: 41.047687,
    lng: 28.992885,
    precision: 'verified',
    nearby: ['Abdi İpekçi Caddesi', 'Maçka Demokrasi Parkı', 'Nişantaşı'],
  },
  'the-ritz-carlton-istanbul': {
    lat: 41.040288,
    lng: 28.992178,
    precision: 'verified',
    nearby: ['Dolmabahçe Sarayı', 'Taksim Meydanı', 'Maçka Parkı'],
  },
  'raffles-istanbul': {
    lat: 41.066486,
    lng: 29.018037,
    precision: 'verified',
    nearby: ['Zorlu PSM', 'Zincirlikuyu', 'Boğaz Köprüsü Hattı'],
  },
  'park-hyatt-istanbul-macka-palas': {
    lat: 41.047565,
    lng: 28.993734,
    precision: 'verified',
    nearby: ['Maçka Demokrasi Parkı', 'Nişantaşı', 'Abdi İpekçi Caddesi'],
  },
  'pera-palace-hotel': {
    lat: 41.031048,
    lng: 28.973474,
    precision: 'verified',
    nearby: ['Pera Müzesi', 'İstiklal Caddesi', 'Galata Kulesi'],
  },

  // ================= ANTALYA (9 Verified, 1 City-Approximate) =================
  'regnum-carya': {
    lat: 36.862515,
    lng: 31.00691,
    precision: 'verified',
    nearby: ['Kadriye Sahili', 'Belek Golf Bölgesi'],
  },
  'rixos-premium-belek': {
    lat: 36.842915,
    lng: 31.094923,
    precision: 'verified',
    nearby: ['Belek Sahil Şeridi', 'Belek Turizm Caddesi'],
  },
  'maxx-royal-belek-golf-resort': {
    lat: 36.849198,
    lng: 31.071271,
    precision: 'verified',
    nearby: ['Belek Plajı', 'Montgomerie Golf Bölgesi'],
  },
  'lara-barut-collection': {
    lat: 36.854346,
    lng: 30.856378,
    precision: 'verified',
    nearby: ['Lara Plajı', 'Güzeloba Sahili'],
  },
  'titanic-mardan-palace': {
    lat: 36.857479,
    lng: 30.919932,
    precision: 'verified',
    nearby: ['Kundu Sahil Bölgesi', 'Aksu Çayı'],
  },
  'kaya-palazzo-golf-resort': {
    lat: 36.860434,
    lng: 30.999999,
    precision: 'verified',
    nearby: ['Üçkum Tepesi', 'Kadriye Plajı'],
  },
  'cullinan-belek': {
    lat: 36.860117,
    lng: 30.973264,
    precision: 'verified',
    nearby: ['Kadriye Sahili', 'Belek Golf Sahaları'],
  },
  'gloria-serenity-resort': {
    lat: 36.841326,
    lng: 31.107295,
    precision: 'verified',
    nearby: ['Acısu Nehri', 'Belek Sahili'],
  },
  'cornelia-diamond-golf-resort-spa': {
    lat: 36.856059,
    lng: 31.03622,
    precision: 'verified',
    nearby: ['Belek Turizm Caddesi', 'İskele Mevkii'],
  },
  'titanic-deluxe-lara': {
    lat: null,
    lng: null,
    precision: 'city-approximate',
    nearby: [],
  },

  // ================= KAPADOKYA (3 Verified, 2 City-Approximate) =================
  'museum-hotel': {
    lat: null,
    lng: null,
    precision: 'city-approximate',
    nearby: [],
  },
  'argos-in-cappadocia': {
    lat: 38.630093,
    lng: 34.807594,
    precision: 'verified',
    nearby: ['Uçhisar Kalesi', 'Güvercinlik Vadisi'],
  },
  'ajwa-cappadocia': {
    lat: null,
    lng: null,
    precision: 'city-approximate',
    nearby: [],
  },
  'cappadocia-marriott-hotel': {
    lat: 38.631052,
    lng: 34.752961,
    precision: 'verified',
    nearby: ['Nevşehir – Ürgüp Hattı', 'Uçhisar Yolu'],
  },
  'doubletree-by-hilton-avanos-cappadocia': {
    lat: 38.714471,
    lng: 34.83035,
    precision: 'verified',
    nearby: ['Kızılırmak Kıyısı', 'Avanos İlçe Merkezi'],
  },

  // ================= BODRUM (2 Verified, 3 City-Approximate) =================
  'mandarin-oriental-bodrum': {
    lat: 37.125231,
    lng: 27.412622,
    precision: 'verified',
    nearby: ['Cennet Koyu', 'Göltürkbükü'],
  },
  'the-bodrum-edition': {
    lat: null,
    lng: null,
    precision: 'city-approximate',
    nearby: [],
  },
  'lujo-hotel-bodrum': {
    lat: 37.135677,
    lng: 27.561213,
    precision: 'verified',
    nearby: ['Güvercinlik Koyu', 'Milas – Bodrum Sahil Hattı'],
  },
  amanruya: {
    lat: null,
    lng: null,
    precision: 'city-approximate',
    nearby: [],
  },
  'kuum-hotel-spa': {
    lat: null,
    lng: null,
    precision: 'city-approximate',
    nearby: [],
  },

  // ================= ROMA (5/5 Verified) =================
  'hotel-de-russie': {
    lat: 41.909909,
    lng: 12.477512,
    precision: 'verified',
    nearby: ['Piazza del Popolo', 'Villa Borghese', 'İspanyol Merdivenleri'],
  },
  'hassler-roma': {
    lat: 41.905986,
    lng: 12.483692,
    precision: 'verified',
    nearby: ['İspanyol Merdivenleri', 'Trinità dei Monti', 'Via Condotti'],
  },
  'rome-cavalieri-waldorf-astoria': {
    lat: 41.918876,
    lng: 12.446681,
    precision: 'verified',
    nearby: ['Monte Mario Parkı', 'Vatikan Bölgesi'],
  },
  'anantara-palazzo-naiadi-rome-hotel': {
    lat: 41.90195,
    lng: 12.49612,
    precision: 'verified',
    nearby: ['Piazza della Repubblica', 'Diocletianus Hamamları', 'Roma Termini'],
  },
  'bulgari-hotel-roma': {
    lat: 41.90672,
    lng: 12.476475,
    precision: 'verified',
    nearby: ['Augustus Mozolesi', 'Ara Pacis Müzesi', 'Via del Corso'],
  },

  // ================= PARİS (5/5 Verified) =================
  'bvlgari-hotel-paris': {
    lat: 48.868325,
    lng: 2.301551,
    precision: 'verified',
    nearby: ['Avenue George V', 'Champs-Élysées', 'Zafer Takı'],
  },
  'cheval-blanc-paris': {
    lat: 48.858857,
    lng: 2.342179,
    precision: 'verified',
    nearby: ['Pont Neuf', 'Louvre Müzesi', 'Seine Nehri'],
  },
  'four-seasons-hotel-george-v': {
    lat: 48.868784,
    lng: 2.300677,
    precision: 'verified',
    nearby: ['Champs-Élysées', 'Zafer Takı', 'Avenue Montaigne'],
  },
  'le-bristol-paris': {
    lat: 48.871827,
    lng: 2.315008,
    precision: 'verified',
    nearby: ['Rue du Faubourg Saint-Honoré', 'Élysée Sarayı', 'Place de la Concorde'],
  },
  'shangri-la-paris': {
    lat: 48.863719,
    lng: 2.293426,
    precision: 'verified',
    nearby: ['Trocadéro', 'Eyfel Kulesi', 'Palais de Tokyo'],
  },

  // ================= DUBAİ (5/5 Verified) =================
  'atlantis-the-royal': {
    lat: 25.137842,
    lng: 55.127337,
    precision: 'verified',
    nearby: ['Palm Jumeirah Doğu Hilali', 'Aquaventure Bölgesi'],
  },
  'burj-al-arab': {
    lat: 25.141433,
    lng: 55.18515,
    precision: 'verified',
    nearby: ['Umm Suqeim Sahili', 'Souk Madinat Jumeirah'],
  },
  'jumeirah-zabeel-saray': {
    lat: 25.098589,
    lng: 55.12356,
    precision: 'verified',
    nearby: ['Palm Jumeirah Batı Hilali', 'Palm Boardwalk'],
  },
  'palazzo-versace-dubai': {
    lat: 25.22744,
    lng: 55.341904,
    precision: 'verified',
    nearby: ['Dubai Creek', 'Jaddaf Waterfront'],
  },
  'jumeirah-beach-hotel': {
    lat: 25.141588,
    lng: 55.190845,
    precision: 'verified',
    nearby: ['Jumeirah Sahili', 'Wild Wadi Bölgesi'],
  },

  // ================= BARCELONA (5/5 Verified) =================
  'hotel-arts-barcelona': {
    lat: 41.386891,
    lng: 2.196222,
    precision: 'verified',
    nearby: ['Port Olímpic', 'Barceloneta Plajı', 'Parc de la Ciutadella'],
  },
  'mercer-hotel-barcelona': {
    lat: 41.382581,
    lng: 2.178966,
    precision: 'verified',
    nearby: ['Gotik Mahalle', 'Barcelona Katedrali', 'Plaça de Sant Jaume'],
  },
  'hotel-el-palace-barcelona': {
    lat: 41.391788,
    lng: 2.17176,
    precision: 'verified',
    nearby: ['Gran Via de les Corts Catalanes', 'Plaça de Catalunya', 'Passeig de Gràcia'],
  },
  'mandarin-oriental-barcelona': {
    lat: 41.391381,
    lng: 2.166914,
    precision: 'verified',
    nearby: ['Passeig de Gràcia', 'Casa Batlló', 'La Pedrera'],
  },
  'w-barcelona': {
    lat: 41.368789,
    lng: 2.190047,
    precision: 'verified',
    nearby: ['Barceloneta Sahili', 'Passeig del Mare Nostrum'],
  },
};

export function getHotelCoordinates(hotelId, city) {
  const entry = HOTEL_COORDINATES[hotelId];
  const fallback = CITY_COORDINATES[city] || { lat: 41.0082, lng: 28.9784 };

  if (
    entry &&
    entry.precision === 'verified' &&
    typeof entry.lat === 'number' &&
    typeof entry.lng === 'number'
  ) {
    return {
      lat: entry.lat,
      lng: entry.lng,
      precision: 'verified',
      nearby: entry.nearby || [],
    };
  }

  return {
    lat: fallback.lat,
    lng: fallback.lng,
    precision: 'city-approximate',
    nearby: [],
  };
}
