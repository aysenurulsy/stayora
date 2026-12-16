import {
  CITY_COVERS,
  UNIQUE_HOTEL_COVERS,
  ROOM_STANDARD_IMAGES,
  ROOM_DELUXE_IMAGES,
  ROOM_SUITE_IMAGES,
  GALLERY_EXTRAS,
} from './hotelImages.js';
import { getHotelCoordinates } from './hotelCoordinates.js';

const RAW_HOTELS = [
  // ================= İSTANBUL (1-10) =================
  {
    id: 'four-seasons-hotel-istanbul-at-sultanahmet',
    name: 'Four Seasons Hotel Istanbul at Sultanahmet',
    city: 'İstanbul',
    country: 'Türkiye',
    district: 'Sultanahmet',
    pricePerNight: 18500,
    originalPrice: 21800,
    dealDiscount: 15,
    deal: true,
    featured: true,
    rating: 4.9,
    reviewCount: 412,
    shortDescription:
      'Tarihi Yarımada’nın kalbinde neoklasik mimari, huzurlu iç avlu bahçesi ve teras manzarasıyla ayrıcalıklı bir şehir konaklaması.',
    fullDescription:
      'Sultanahmet’in tarihi dokusuyla bütünleşen bu zarif konaklama tesisi, sakin iç bahçesi, el işçiliği detayları ve seçkin restoran alanlarıyla misafirlerine dingin bir İstanbul deneyimi sunar. Tarihi yapılara yürüme mesafesindeki konumuyla hem kültür gezileri hem de özel konaklamalar için idealdir.',
    amenities: [
      'Ücretsiz Yüksek Hızlı Wi-Fi',
      'Avlu Bahçesi & Teras',
      'Spa & Wellness Merkezi',
      'Gastronomi Restoranı',
      '24 Saat Concierge',
      'Fitness Stüdyosu',
      'Havaalanı Transferi',
    ],
  },
  {
    id: 'four-seasons-hotel-istanbul-at-the-bosphorus',
    name: 'Four Seasons Hotel Istanbul at the Bosphorus',
    city: 'İstanbul',
    country: 'Türkiye',
    district: 'Beşiktaş · Boğaz Kıyısı',
    pricePerNight: 22400,
    featured: true,
    rating: 4.9,
    reviewCount: 528,
    shortDescription:
      'Boğaz kıyısında restore edilmiş 19. yüzyıl saray atmosferi, açık havuz ve panoramik su manzarası.',
    fullDescription:
      'İstanbul Boğazı’nın tam kıyısında yer alan tesis, Osmanlı döneminden izler taşıyan zarif mimariyi çağdaş konforla birleştirir. Boğaza nazır açık havuzu, geleneksel Türk hamamı ve gün batımı terasıyla unutulmaz bir şehir kaçamağı sunar.',
    amenities: [
      'Boğaz Manzaralı Açık Havuz',
      'Geleneksel Türk Hamamı & Spa',
      'Özel İskele Erişimi',
      'Ücretsiz Wi-Fi',
      'Fine Dining Restoran',
      'Vale Park Hizmeti',
      'Fitness & Pilates',
    ],
  },
  {
    id: 'ciragan-palace-kempinski-istanbul',
    name: 'Çırağan Palace Kempinski Istanbul',
    city: 'İstanbul',
    country: 'Türkiye',
    district: 'Ortaköy · Boğaz',
    pricePerNight: 24900,
    originalPrice: 28500,
    dealDiscount: 13,
    deal: true,
    featured: true,
    rating: 4.9,
    reviewCount: 640,
    shortDescription:
      'Boğaz’a uzanan görkemli saray bahçeleri, ısıtmalı sonsuzluk havuzu ve zamansız mimari zarafet.',
    fullDescription:
      'İstanbul’un simgesel kıyı silüetinde konumlanan Çırağan Palace Kempinski, geniş peyzajlı bahçeleri, Boğaz ile bütünleşen ısıtmalı sonsuzluk havuzu ve saray zarafetini yansıtan iç mekanlarıyla öne çıkar.',
    amenities: [
      'Isıtmalı Sonsuzluk Havuzu',
      'Boğaz Kıyısı Bahçe',
      'Spa & Türk Hamamı',
      'Gurme Restoranlar',
      '24 Saat Oda Servisi',
      'Ücretsiz Wi-Fi',
      'Toplantı & Balo Salonları',
    ],
  },
  {
    id: 'the-peninsula-istanbul',
    name: 'The Peninsula Istanbul',
    city: 'İstanbul',
    country: 'Türkiye',
    district: 'Karaköy · Boğaz',
    pricePerNight: 23200,
    featured: false,
    rating: 4.9,
    reviewCount: 289,
    shortDescription:
      'Tarihi Karaköy sahilinde yeniden yorumlanan zarif binalar, Boğaz manzaralı teras ve seçkin spa deneyimi.',
    fullDescription:
      'Karaköy’ün kültürel enerjisini Boğaz’ın dinginliğiyle buluşturan tesis, yüksek tavanlı ferah odaları, kapalı yüzme havuzu ve sanatsal iç tasarım detaylarıyla çağdaş lüks anlayışını yansıtır.',
    amenities: [
      'Boğaz Kıyısı Teras',
      'Kapalı Mermer Havuz',
      'Spa & Wellness',
      'Ücretsiz Wi-Fi',
      'Çatı Restoranı',
      '24 Saat Concierge',
    ],
  },
  {
    id: 'shangri-la-bosphorus-istanbul',
    name: 'Shangri-La Bosphorus Istanbul',
    city: 'İstanbul',
    country: 'Türkiye',
    district: 'Beşiktaş',
    pricePerNight: 16800,
    featured: false,
    rating: 4.8,
    reviewCount: 374,
    shortDescription:
      'Asya misafirperverliği ile İstanbul zarafetini buluşturan geniş süitler, sakin spa alanı ve Boğaz görünümü.',
    fullDescription:
      'Beşiktaş sahilinde konumlanan tesis, dingin renk paletine sahip geniş odaları, uluslararası mutfak seçenekleri ve ödüllü spa konseptiyle hem iş hem tatil amaçlı seyahatlere hitap eder.',
    amenities: [
      'CHI Spa & Hamam',
      'Isıtmalı Kapalı Havuz',
      'Asya & Akdeniz Mutfağı',
      'Ücretsiz Wi-Fi',
      'Fitness Merkezi',
      'Vale Otopark',
    ],
  },
  {
    id: 'the-st-regis-istanbul',
    name: 'The St. Regis Istanbul',
    city: 'İstanbul',
    country: 'Türkiye',
    district: 'Nişantaşı',
    pricePerNight: 15900,
    featured: false,
    rating: 4.8,
    reviewCount: 318,
    shortDescription:
      'Nişantaşı’nın moda ve sanat sokaklarında Art Deco çizgiler, çatı restoranı ve kişiselleştirilmiş servis.',
    fullDescription:
      'Şehrin tasarım ve alışveriş merkezi Nişantaşı’nda yer alan The St. Regis Istanbul, çağdaş sanat koleksiyonu, zarif Art Deco iç mekanları ve Maçka Parkı manzaralı odalarıyla seçkin bir şehir oteli deneyimi sunar.',
    amenities: [
      'Çatı Katı Restoran & Lounge',
      'Iridium Spa',
      'Kişisel Butler Servisi',
      'Ücretsiz Wi-Fi',
      'Fitness Stüdyosu',
      'Özel Otopark',
    ],
  },
  {
    id: 'the-ritz-carlton-istanbul',
    name: 'The Ritz-Carlton Istanbul',
    city: 'İstanbul',
    country: 'Türkiye',
    district: 'Şişli · Dolmabahçe',
    pricePerNight: 14700,
    featured: false,
    rating: 4.7,
    reviewCount: 445,
    shortDescription:
      'Panoramik Boğaz manzaralı modern odalar, açık hava spa terası ve merkezi şehir konumu.',
    fullDescription:
      'Dolmabahçe ve Boğaz’a hakim konumuyla dikkat çeken tesis, çağdaş Anadolu esintileri taşıyan iç mekanları, ferah spa alanı ve yüksek katlardaki panoramik manzarasıyla konforlu bir İstanbul konaklaması sağlar.',
    amenities: [
      'Açık & Kapalı Havuz',
      'Anadolu Spa & Hamam',
      'Panoramik Boğaz Manzarası',
      'Ücretsiz Wi-Fi',
      'Club Lounge',
      'Fitness Merkezi',
    ],
  },
  {
    id: 'raffles-istanbul',
    name: 'Raffles Istanbul',
    city: 'İstanbul',
    country: 'Türkiye',
    district: 'Beşiktaş · Zorlu',
    pricePerNight: 17400,
    featured: false,
    rating: 4.8,
    reviewCount: 362,
    shortDescription:
      'Geniş balkonlu ferah odalar, çağdaş sanat seçkisi ve şehrin üzerinde panoramik açık havuz.',
    fullDescription:
      'Modern İstanbul’un dinamizmini yüksek konforla buluşturan Raffles Istanbul, doğal ışık alan geniş odaları, kapsamlı wellness merkezi ve sanat odaklı ortak alanlarıyla ferah bir atmosfer sunar.',
    amenities: [
      'Açık & Kapalı Yüzme Havuzu',
      'Geniş Spa & Wellness',
      'Balkonlu Odalar',
      'Ücretsiz Wi-Fi',
      'Gurme Restoran',
      '24 Saat Concierge',
    ],
  },
  {
    id: 'park-hyatt-istanbul-macka-palas',
    name: 'Park Hyatt Istanbul – Maçka Palas',
    city: 'İstanbul',
    country: 'Türkiye',
    district: 'Maçka · Nişantaşı',
    pricePerNight: 13800,
    featured: false,
    rating: 4.7,
    reviewCount: 254,
    shortDescription:
      'Tarihi Maçka Palas mimarisinde sıcak butik atmosfer, spa banyolu odalar ve seçkin Nişantaşı konumu.',
    fullDescription:
      'İtalyan mimar Giulio Mongeri imzalı tarihi yapıda hizmet veren otel, butik ölçeği, doğal taş banyolu odaları ve şık avlu lounge alanıyla sakin bir şehir deneyimi arayanlara hitap eder.',
    amenities: [
      'Spa & Buhar Odası',
      'Açık Havuz',
      'Butik Lounge & Restoran',
      'Ücretsiz Wi-Fi',
      'Fitness Alanı',
      'Vale Park',
    ],
  },
  {
    id: 'pera-palace-hotel',
    name: 'Pera Palace Hotel',
    city: 'İstanbul',
    country: 'Türkiye',
    district: 'Beyoğlu · Tepebaşı',
    pricePerNight: 12900,
    originalPrice: 15200,
    dealDiscount: 15,
    deal: true,
    featured: false,
    rating: 4.8,
    reviewCount: 510,
    shortDescription:
      '1892’den bugüne uzanan efsanevi tarih, kubbeli çay salonu ve Haliç’e bakan nostaljik zarafet.',
    fullDescription:
      'İstanbul’un kültürel hafızasında özel bir yere sahip Pera Palace Hotel, neoklasik ve Art Nouveau mimari mirası, tarihi pastanesi ve özenle yenilenmiş odalarıyla benzersiz bir atmosfer sunar.',
    amenities: [
      'Tarihi Pastane & Çay Salonu',
      'Kapalı Havuz & Spa',
      'Haliç Manzaralı Balkonlar',
      'Ücretsiz Wi-Fi',
      '24 Saat Resepsiyon',
      'Kültürel Müze Alanı',
    ],
  },

  // ================= ANTALYA (11-20) =================
  {
    id: 'regnum-carya',
    name: 'Regnum Carya',
    city: 'Antalya',
    country: 'Türkiye',
    district: 'Belek',
    pricePerNight: 19200,
    featured: true,
    rating: 4.9,
    reviewCount: 590,
    shortDescription:
      'Çam ormanları ile Akdeniz kıyısı arasında beyaz kumlu plaj, şampiyona golf sahası ve geniş aile havuzları.',
    fullDescription:
      'Belek’in yeşil doğası içinde konumlanan Regnum Carya, geniş yüzme havuzları, özel iskeleli plajı, uluslararası golf sahası ve zengin gastronomi seçenekleriyle dört mevsim resort konforu sunar.',
    amenities: [
      'Özel Kum Plaj & İskele',
      'Şampiyona Golf Sahası',
      'Çoklu Açık & Isıtmalı Havuz',
      'Spa & Türk Hamamı',
      'Çocuk Kulübü',
      'Ücretsiz Wi-Fi',
      'Tenis Kortları',
    ],
  },
  {
    id: 'rixos-premium-belek',
    name: 'Rixos Premium Belek',
    city: 'Antalya',
    country: 'Türkiye',
    district: 'Belek',
    pricePerNight: 16400,
    originalPrice: 19300,
    dealDiscount: 15,
    deal: true,
    featured: false,
    rating: 4.8,
    reviewCount: 712,
    shortDescription:
      'Uzun Akdeniz kumsalı, spor akademisi, Osmanlı esintili spa ve canlı akşam atmosferiyle tam kapsamlı resort.',
    fullDescription:
      'Toros Dağları manzarası ve çam ağaçları arasında uzanan Rixos Premium Belek, aileler ve çiftler için dengeli dinlenme alanları, açık hava spor etkinlikleri ve çeşitli dünya mutfağı restoranları sunar.',
    amenities: [
      '700m Özel Plaj',
      'Anjana Spa & Hamam',
      'Açık & Kapalı Havuzlar',
      'Spor Akademisi',
      'A la Carte Restoranlar',
      'Ücretsiz Wi-Fi',
    ],
  },
  {
    id: 'maxx-royal-belek-golf-resort',
    name: 'Maxx Royal Belek Golf Resort',
    city: 'Antalya',
    country: 'Türkiye',
    district: 'Belek',
    pricePerNight: 25600,
    featured: true,
    rating: 4.9,
    reviewCount: 486,
    shortDescription:
      'Tamamı süit ve villa konseptli geniş yaşam alanları, özel golf kulübü ve üst düzey gastronomi.',
    fullDescription:
      'Ferah mimarisi ve kişiselleştirilmiş tatil yaklaşımıyla tanınan Maxx Royal Belek, deniz veya golf manzaralı geniş yaşam alanları, su parkı, çikolata atölyesi ve sakin plaj kabanalarıyla ayrıcalıklı bir tatil atmosferi yaratır.',
    amenities: [
      'Özel Plaj Kabanaları',
      'Golf Kulübü',
      'Geniş Spa Merkezi',
      'Su Parkı & Havuzlar',
      '24 Saat Gurme Restoran',
      'Ücretsiz Wi-Fi',
    ],
  },
  {
    id: 'lara-barut-collection',
    name: 'Lara Barut Collection',
    city: 'Antalya',
    country: 'Türkiye',
    district: 'Lara',
    pricePerNight: 14200,
    featured: false,
    rating: 4.8,
    reviewCount: 534,
    shortDescription:
      'Geniş tropikal bahçeler, sürdürülebilir resort yaklaşımı ve sakin Akdeniz plajıyla dengeli tatil.',
    fullDescription:
      'Antalya merkeze yakın Lara sahilinde yer alan Lara Barut Collection, yemyeşil peyzajı, yetişkinlere özel sakin havuzları ve zengin Akdeniz lezzetleriyle huzurlu bir tatil deneyimi sunar.',
    amenities: [
      'Özel Mavi Bayraklı Plaj',
      'Yetişkin & Aile Havuzları',
      'Spa & Thalasso',
      'A la Carte Restoranlar',
      'Ücretsiz Wi-Fi',
      'Fitness & Yoga',
    ],
  },
  {
    id: 'titanic-mardan-palace',
    name: 'Titanic Mardan Palace',
    city: 'Antalya',
    country: 'Türkiye',
    district: 'Kundu · Lara',
    pricePerNight: 17900,
    featured: false,
    rating: 4.7,
    reviewCount: 620,
    shortDescription:
      'Saray mimarisinden ilham alan ihtişamlı avlu, devasa lagün havuzu ve Akdeniz kıyısında gösterişli tatil.',
    fullDescription:
      'İstanbul’un tarihi yapılarından esinlenen mimarisiyle dikkat çeken Titanic Mardan Palace, ortasında yer alan dev yüzme havuzu, kapsamlı spa merkezi ve zengin eğlence olanaklarıyla benzersiz bir resort deneyimi sunar.',
    amenities: [
      'Dev Lagün Yüzme Havuzu',
      'Özel İskele & Plaj',
      'Kapsamlı Spa Merkezi',
      'Çoklu Restoran & Lounge',
      'Ücretsiz Wi-Fi',
      'Çocuk & Gençlik Kulübü',
    ],
  },
  {
    id: 'kaya-palazzo-golf-resort',
    name: 'Kaya Palazzo Golf Resort',
    city: 'Antalya',
    country: 'Türkiye',
    district: 'Belek',
    pricePerNight: 15800,
    featured: false,
    rating: 4.7,
    reviewCount: 410,
    shortDescription:
      'Modern Akdeniz mimarisi, havuza doğrudan çıkışlı odalar, golf erişimi ve ferah plaj iskelesi.',
    fullDescription:
      'Belek sahil şeridinde şık mimarisiyle öne çıkan Kaya Palazzo Golf Resort, havuz erişimli süit seçenekleri, uluslararası mutfakları ve geniş spa alanıyla rahat bir tatil atmosferi sunar.',
    amenities: [
      'Özel Plaj & İskele',
      'Golf Sahası Erişimi',
      'Spa & Sağlık Merkezi',
      'Açık & Kapalı Havuzlar',
      'Ücretsiz Wi-Fi',
      'Fitness Merkezi',
    ],
  },
  {
    id: 'cullinan-belek',
    name: 'Cullinan Belek',
    city: 'Antalya',
    country: 'Türkiye',
    district: 'Belek',
    pricePerNight: 21500,
    featured: false,
    rating: 4.9,
    reviewCount: 332,
    shortDescription:
      'Çağdaş tasarım çizgileri, beyaz kumlu sahil, iki farklı golf parkuru ve nehir-deniz buluşması.',
    fullDescription:
      'Modern mimariyle doğayı buluşturan Cullinan Belek, aydınlık ve minimalist iç mekanları, geniş ısıtmalı havuzları, özel sahil kabanaları ve seçkin gastronomi noktalarıyla yeni nesil lüks resort anlayışını temsil eder.',
    amenities: [
      'Beyaz Kumlu Özel Plaj',
      '36 Delikli Golf Links',
      'C’ESPACE Spa',
      'Isıtmalı Lagün Havuzları',
      'Ücretsiz Wi-Fi',
      '24 Saat Yiyecek & İçecek',
    ],
  },
  {
    id: 'gloria-serenity-resort',
    name: 'Gloria Serenity Resort',
    city: 'Antalya',
    country: 'Türkiye',
    district: 'Belek',
    pricePerNight: 16900,
    featured: false,
    rating: 4.8,
    reviewCount: 398,
    shortDescription:
      'Nehir kenarında çam ağaçlarıyla çevrili huzurlu mimari, doğal malzemeler ve sakin resort atmosferi.',
    fullDescription:
      'Adına yakışır şekilde dinginlik ve zarafet sunan Gloria Serenity Resort, Acısu Nehri üzerindeki ahşap köprüyle ulaşılan özel plajı, geniş bahçeleri ve modern spa merkeziyle yenilenmek isteyenler için tasarlanmıştır.',
    amenities: [
      'Özel Plaj & Ahşap Köprü',
      'Serenity Spa & Hamam',
      'Tuzlu Su & Açık Havuzlar',
      'Golf Resort Erişimi',
      'Ücretsiz Wi-Fi',
      'Gastronomi Restoranları',
    ],
  },
  {
    id: 'cornelia-diamond-golf-resort-spa',
    name: 'Cornelia Diamond Golf Resort & Spa',
    city: 'Antalya',
    country: 'Türkiye',
    district: 'Belek',
    pricePerNight: 14900,
    featured: false,
    rating: 4.6,
    reviewCount: 465,
    shortDescription:
      'Geniş yüzme havuzu kompleksi, golf severler için özel tasarım parkur ve aile dostu Akdeniz konaklaması.',
    fullDescription:
      'Belek’in popüler sahil kesiminde yer alan Cornelia Diamond, çok katmanlı havuzları, ödüllü golf sahası bağlantısı ve kapsamlı spa ritüelleriyle hem aktif hem dinlendirici tatil arayanlara uygundur.',
    amenities: [
      'Geniş Havuz Kompleksi',
      'Özel Kum Plaj',
      'Crassula Spa',
      'Golf Sahası',
      'Ücretsiz Wi-Fi',
      'Spor & Tenis Alanları',
    ],
  },
  {
    id: 'titanic-deluxe-lara',
    name: 'Titanic Deluxe Lara',
    city: 'Antalya',
    country: 'Türkiye',
    district: 'Lara',
    pricePerNight: 12400,
    featured: false,
    rating: 4.6,
    reviewCount: 540,
    shortDescription:
      'İkonik gemi mimarisi, olimpik yüzme havuzları ve Lara kumsalında enerjik aile tatili.',
    fullDescription:
      'Klasikleşen gemi silüetli mimarisiyle Lara sahilinde yer alan Titanic Deluxe Lara, geniş havuz seçenekleri, plaj kulübü, spa olanakları ve şehir merkezine yakınlığıyla keyifli bir tatil alternatifi sunar.',
    amenities: [
      'Olimpik & Açık Havuzlar',
      'Lara Özel Plajı',
      'BeFine Spa & Wellness',
      'Aile & Çocuk Alanları',
      'Ücretsiz Wi-Fi',
      'Fitness & Spor Sahaları',
    ],
  },

  // ================= KAPADOKYA (21-25) =================
  {
    id: 'museum-hotel',
    name: 'Museum Hotel',
    city: 'Kapadokya',
    country: 'Türkiye',
    district: 'Uçhisar',
    pricePerNight: 18900,
    originalPrice: 22400,
    dealDiscount: 16,
    deal: true,
    featured: true,
    rating: 4.9,
    reviewCount: 388,
    shortDescription:
      'Yaşayan müze konseptli kaya oyma odalar, vadilere bakan ısıtmalı havuz ve gün doğumu balon manzarası.',
    fullDescription:
      'Uçhisar’ın en yüksek noktalarından birinde konumlanan Museum Hotel, özenle restore edilmiş tarihi taş ve mağara odaları, antika detayları ve Kapadokya vadilerine hakim açık havuzuyla eşsiz bir butik deneyim sunar.',
    amenities: [
      'Vadi Manzaralı Isıtmalı Havuz',
      'Gün Doğumu Balon Terası',
      'Anadolu Gastronomi Restoranı',
      'Ücretsiz Wi-Fi',
      'Özel Şömineli Süitler',
      '24 Saat Concierge',
    ],
  },
  {
    id: 'argos-in-cappadocia',
    name: 'Argos in Cappadocia',
    city: 'Kapadokya',
    country: 'Türkiye',
    district: 'Uçhisar · Güvercinlik Vadisi',
    pricePerNight: 16500,
    featured: true,
    rating: 4.9,
    reviewCount: 342,
    shortDescription:
      'Tarihi manastır kalıntıları üzerine kurulu taş konaklar, yeraltı tünelleri ve Güvercinlik Vadisi manzarası.',
    fullDescription:
      'Binlerce yıllık tarihi dokuya saygıyla restore edilen Argos in Cappadocia, teraslı taş evleri, sakin bahçeleri ve Erciyes’e uzanan panoramasıyla dingin, otantik ve ilham verici bir Kapadokya konaklaması sunar.',
    amenities: [
      'Panoramik Vadi Terasları',
      'Teras & Bahçe Restoranı',
      'Taş & Mağara Oda Seçenekleri',
      'Ücretsiz Wi-Fi',
      'Özel Rehberli Vadi Yürüyüşü',
      'Ücretsiz Otopark',
    ],
  },
  {
    id: 'ajwa-cappadocia',
    name: 'AJWA Cappadocia',
    city: 'Kapadokya',
    country: 'Türkiye',
    district: 'Mustafapaşa · Ürgüp',
    pricePerNight: 13600,
    featured: false,
    rating: 4.8,
    reviewCount: 215,
    shortDescription:
      'Geleneksel el sanatlarıyla bezeli süitler, sakin bahçe avluları ve doğal Kapadokya taş mimarisi.',
    fullDescription:
      'Mustafapaşa köyünün huzurlu atmosferinde konumlanan AJWA Cappadocia, sedef kakmalı mobilyalar, el dokuması halılar, organik bahçe ürünleri ve dingin spa alanıyla kültürel bir konaklama deneyimi sunar.',
    amenities: [
      'Spa & Geleneksel Hamam',
      'Kapalı Havuz',
      'Yöresel & Modern Restoran',
      'Ücretsiz Wi-Fi',
      'Geniş Bahçe & Teras',
      'Ücretsiz Otopark',
    ],
  },
  {
    id: 'cappadocia-marriott-hotel',
    name: 'Cappadocia Marriott Hotel',
    city: 'Kapadokya',
    country: 'Türkiye',
    district: 'Nevşehir · Göreme Yolu',
    pricePerNight: 9400,
    featured: false,
    rating: 4.6,
    reviewCount: 278,
    shortDescription:
      'Bölgenin doğal renklerinden ilham alan çağdaş odalar, geniş spa merkezi ve merkezi keşif konumu.',
    fullDescription:
      'Göreme ve Ürgüp rotalarına kolay ulaşım sağlayan Cappadocia Marriott Hotel, modern konfor standartlarını Kapadokya’nın sıcak taş tonlarıyla birleştirir. Açık-kapalı havuzları ve ferah odalarıyla rahat bir konaklama sunar.',
    amenities: [
      'Kapalı & Açık Yüzme Havuzu',
      'Spa & Fitness Merkezi',
      'Modern Restoran & Lounge',
      'Ücretsiz Wi-Fi',
      'Toplantı Alanları',
      'Ücretsiz Otopark',
    ],
  },
  {
    id: 'doubletree-by-hilton-avanos-cappadocia',
    name: 'DoubleTree by Hilton Avanos Cappadocia',
    city: 'Kapadokya',
    country: 'Türkiye',
    district: 'Avanos',
    pricePerNight: 7600,
    featured: false,
    rating: 4.5,
    reviewCount: 310,
    shortDescription:
      'Kızılırmak kıyısındaki Avanos’ta ferah bahçe, geniş yüzme havuzu ve sıcak misafirperverlik.',
    fullDescription:
      'Çömlekçilik geleneğiyle ünlü Avanos’ta konumlanan DoubleTree by Hilton, peyzajlı bahçeleri, geniş aile odaları ve bölgedeki tüm tarihi noktalara ulaşım kolaylığıyla konforlu bir Kapadokya üssü sunar.',
    amenities: [
      'Açık & Kapalı Havuz',
      'Spa & Sauna',
      'Bahçe Restoranı',
      'Ücretsiz Wi-Fi',
      'Fitness Merkezi',
      'Ücretsiz Otopark',
    ],
  },

  // ================= BODRUM (26-30) =================
  {
    id: 'mandarin-oriental-bodrum',
    name: 'Mandarin Oriental, Bodrum',
    city: 'Bodrum',
    country: 'Türkiye',
    district: 'Cennet Koyu · Göltürkbükü',
    pricePerNight: 26800,
    featured: true,
    rating: 4.9,
    reviewCount: 418,
    shortDescription:
      'Cennet Koyu’nun turkuaz sularında zeytin ağaçları arasına gizlenmiş iki özel plajlı zamansız resort.',
    fullDescription:
      'Ege’nin en sakin koylarından Cennet Koyu’na bakan Mandarin Oriental, Bodrum; geniş teraslı süitleri, iki ayrı özel plajı, dünya standartlarında spa merkezi ve rafine restoranlarıyla huzurlu bir kıyı sığınağı sunar.',
    amenities: [
      'İki Özel Plaj & İskele',
      'Ödüllü Spa & Wellness',
      'Panoramik Açık Havuzlar',
      'Seçkin Dünya Mutfağı',
      'Ücretsiz Wi-Fi',
      'Su Sporları Merkezi',
    ],
  },
  {
    id: 'the-bodrum-edition',
    name: 'The Bodrum EDITION',
    city: 'Bodrum',
    country: 'Türkiye',
    district: 'Yalıkavak',
    pricePerNight: 22900,
    originalPrice: 26500,
    dealDiscount: 14,
    deal: true,
    featured: false,
    rating: 4.8,
    reviewCount: 356,
    shortDescription:
      'Yalıkavak’ta minimalist çağdaş mimari, Ege’ye uzanan sonsuzluk havuzu ve şık beach club atmosferi.',
    fullDescription:
      'Doğal ahşap, beyaz taş ve dingin Ege tonlarıyla tasarlanan The Bodrum EDITION, özel iskeleli beach club alanı, sonsuzluk havuzu ve gün batımı gastronomi deneyimleriyle modern butik lüksü yansıtır.',
    amenities: [
      'Sonsuzluk Havuzu',
      'Özel İskele & Beach Club',
      'Modern Türk Hamamı & Spa',
      'İmza Restoranlar',
      'Ücretsiz Wi-Fi',
      'Vale Hizmeti',
    ],
  },
  {
    id: 'lujo-hotel-bodrum',
    name: 'Lujo Hotel Bodrum',
    city: 'Bodrum',
    country: 'Türkiye',
    district: 'Güvercinlik',
    pricePerNight: 21400,
    featured: false,
    rating: 4.8,
    reviewCount: 472,
    shortDescription:
      'Sanat ve keyif odaklı tasarım, kademeli Ege manzaralı süitler, beyaz kumlu koy ve yaratıcı mutfak.',
    fullDescription:
      'Güvercinlik Koyu’nun yamacına kurulu Lujo Hotel Bodrum, neredeyse tüm odalardan kesintisiz deniz manzarası, çok sayıda tematik restoran, ısıtmalı açık havuzlar ve estetik mimari detaylar sunar.',
    amenities: [
      'Özel Beyaz Kum Plaj',
      'Isıtmalı Açık Havuzlar',
      'Sensum Spa',
      'A la Carte Gastronomi',
      'Ücretsiz Wi-Fi',
      'Çocuk & Sanat Atölyeleri',
    ],
  },
  {
    id: 'amanruya',
    name: 'Amanruya',
    city: 'Bodrum',
    country: 'Türkiye',
    district: 'Demirbükü Koyu',
    pricePerNight: 28900,
    featured: false,
    rating: 4.9,
    reviewCount: 184,
    shortDescription:
      'Çam ormanı içinde her biri özel havuzlu taş pavilyonlar, sessiz koy ve minimalist Ege mimarisi.',
    fullDescription:
      'Bodrum’un el değmemiş kuzey kıyısında yer alan Amanruya, geleneksel taş ev mimarisini dingin lüksle yorumlar. Özel bahçeli ve havuzlu pavilyonları, 50 metrelik mermer havuzu ve sakin çakıl plajıyla tam mahremiyet sunar.',
    amenities: [
      '50m Sonsuzluk Mermer Havuzu',
      'Özel Havuzlu Pavilyonlar',
      'Sakin Özel Koy & İskele',
      'Kütüphane Kulesi & Lounge',
      'Ücretsiz Wi-Fi',
      'Spa & Yoga Alanı',
    ],
  },
  {
    id: 'kuum-hotel-spa',
    name: 'Kuum Hotel & Spa',
    city: 'Bodrum',
    country: 'Türkiye',
    district: 'Türkbükü',
    pricePerNight: 12800,
    featured: false,
    rating: 4.6,
    reviewCount: 295,
    shortDescription:
      'Türkbükü’nün gözde kıyısında geniş güneşlenme iskelesi, modern tasarım ve sakin spa atmosferi.',
    fullDescription:
      'Ege’nin en sevilen koylarından Türkbükü’nde yer alan Kuum Hotel & Spa, denize sıfır ahşap iskelesi, sade ve aydınlık odaları ve yenileyici spa alanıyla keyifli bir Bodrum kaçamağı sunar.',
    amenities: [
      'Denize Sıfır Güneşlenme İskelesi',
      'Spa & Sauna',
      'Deniz Manzaralı Restoran',
      'Ücretsiz Wi-Fi',
      'Fitness Alanı',
      'Vale Park',
    ],
  },

  // ================= ROMA (31-35) =================
  {
    id: 'hotel-de-russie',
    name: 'Hotel de Russie',
    city: 'Roma',
    country: 'İtalya',
    district: 'Piazza del Popolo',
    pricePerNight: 21800,
    featured: true,
    rating: 4.9,
    reviewCount: 390,
    shortDescription:
      'Piazza del Popolo ile İspanyol Merdivenleri arasında gizli teraslı bahçesiyle efsanevi Roma zarafeti.',
    fullDescription:
      'Roma’nın en prestijli yürüyüş aksında konumlanan Hotel de Russie, palmiyeler ve narenciye ağaçlarıyla dolu gizli avlu bahçesi, klasik İtalyan stilini çağdaş dokunuşlarla buluşturan odalarıyla unutulmaz bir konaklama sunar.',
    amenities: [
      'Gizli Teraslı Avlu Bahçesi',
      'De Russie Spa & Tuzlu Havuz',
      'İtalyan Bahçe Restoranı',
      'Ücretsiz Wi-Fi',
      '24 Saat Concierge',
      'Fitness Salonu',
    ],
  },
  {
    id: 'hassler-roma',
    name: 'Hassler Roma',
    city: 'Roma',
    country: 'İtalya',
    district: 'Trinità dei Monti · İspanyol Merdivenleri',
    pricePerNight: 23500,
    featured: false,
    rating: 4.8,
    reviewCount: 344,
    shortDescription:
      'İspanyol Merdivenleri’nin zirvesinde klasik İtalyan misafirperverliği ve panoramik Roma silüeti.',
    fullDescription:
      'Roma’nın en ikonik manzaralarından birine sahip Hassler Roma, zamansız klasik dekorasyonu, şehrin kubbelerine bakan panoramik teras restoranı ve sıcak aile işletmesi geleneğiyle öne çıkar.',
    amenities: [
      'Panoramik Çatı Restoranı',
      'Amorvero Spa & Teras',
      'İç Avlu Bahçesi',
      'Ücretsiz Wi-Fi',
      '24 Saat Concierge',
      'Fitness Alanı',
    ],
  },
  {
    id: 'rome-cavalieri-waldorf-astoria',
    name: 'Rome Cavalieri, A Waldorf Astoria Hotel',
    city: 'Roma',
    country: 'İtalya',
    district: 'Monte Mario',
    pricePerNight: 16200,
    originalPrice: 19400,
    dealDiscount: 16,
    deal: true,
    featured: false,
    rating: 4.7,
    reviewCount: 482,
    shortDescription:
      'Özel Akdeniz parkı içinde resort konforu, eşsiz sanat koleksiyonu ve Vatikan’a uzanan tepe manzarası.',
    fullDescription:
      'Monte Mario tepesinde geniş yeşil bir park içinde yer alan Rome Cavalieri, açık ve kapalı yüzme havuzları, Roma’nın en kapsamlı spa merkezlerinden biri ve şehre bakan ferah balkonlu odalarıyla resort rahatlığını şehir tatiline taşır.',
    amenities: [
      'Özel Park & Açık Havuzlar',
      'Cavalieri Grand Spa',
      'Panoramik Şehir Manzarası',
      'Tenis Kortları',
      'Ücretsiz Wi-Fi',
      'Şehir Merkezi Servisi',
    ],
  },
  {
    id: 'anantara-palazzo-naiadi-rome-hotel',
    name: 'Anantara Palazzo Naiadi Rome Hotel',
    city: 'Roma',
    country: 'İtalya',
    district: 'Piazza della Repubblica',
    pricePerNight: 17600,
    featured: false,
    rating: 4.8,
    reviewCount: 305,
    shortDescription:
      '19. yüzyıl mermer sarayında yüksek tavanlı odalar, antik kalıntılar üzerinde spa ve çatı havuzu.',
    fullDescription:
      'Piazza della Repubblica’nın yarım ay şeklindeki görkemli cephesinde yer alan Anantara Palazzo Naiadi, tarihi Roma hamamlarının mirası üzerinde yükselen zarif odaları ve çatı terasındaki dinlenme alanıyla dikkat çeker.',
    amenities: [
      'Çatı Terası & Sezonluk Havuz',
      'Anantara Spa',
      'Yüksek Tavanlı Saray Odaları',
      'Ücretsiz Wi-Fi',
      'İtalyan Mutfağı Restoranı',
      'Fitness Merkezi',
    ],
  },
  {
    id: 'bulgari-hotel-roma',
    name: 'Bulgari Hotel Roma',
    city: 'Roma',
    country: 'İtalya',
    district: 'Piazza Augusto Imperatore',
    pricePerNight: 27400,
    featured: false,
    rating: 4.9,
    reviewCount: 198,
    shortDescription:
      'İtalyan mermeri, zarif çağdaş zanaatkârlık ve Roma antik mirasına bakan rafine teras deneyimi.',
    fullDescription:
      'Campo Marzio’nun kalbinde yer alan Bulgari Hotel Roma, sıcak taş dokuları, sanatsal mozaikli kapalı havuzu ve çağdaş İtalyan tasarım diliyle sofistike bir konaklama deneyimi sunar.',
    amenities: [
      'Mozaikli Kapalı Spa Havuzu',
      'Çatı Terası & Lounge',
      'İmza İtalyan Restoranı',
      'Ücretsiz Wi-Fi',
      'Kütüphane & Sanat Alanı',
      '24 Saat Concierge',
    ],
  },

  // ================= PARİS (36-40) =================
  {
    id: 'bvlgari-hotel-paris',
    name: 'Bvlgari Hotel Paris',
    city: 'Paris',
    country: 'Fransa',
    district: 'Avenue George V · Altın Üçgen',
    pricePerNight: 26200,
    featured: false,
    rating: 4.9,
    reviewCount: 224,
    shortDescription:
      'Avenue George V üzerinde İtalyan tasarım zarafeti, 25 metrelik spa havuzu ve sakin iç avlu.',
    fullDescription:
      'Paris’in Altın Üçgen bölgesinde yer alan Bvlgari Hotel Paris, çağdaş İtalyan mimarisiyle Paris şıklığını bir araya getirir. Doğal taş ve ipek dokularla bezeli odaları ve huzurlu bahçesiyle seçkin bir şehir konaklaması sunar.',
    amenities: [
      '25m Kapalı Spa Havuzu',
      'Özel İç Bahçe',
      'İtalyan Gastronomi Restoranı',
      'Ücretsiz Wi-Fi',
      'Fitness & Wellness',
      '24 Saat Concierge',
    ],
  },
  {
    id: 'cheval-blanc-paris',
    name: 'Cheval Blanc Paris',
    city: 'Paris',
    country: 'Fransa',
    district: 'Pont Neuf · Seine Kıyısı',
    pricePerNight: 28400,
    featured: true,
    rating: 4.9,
    reviewCount: 276,
    shortDescription:
      'Seine Nehri ve Pont Neuf manzaralı Art Deco başyapıt, teras bahçesi ve ikonik Paris atmosferi.',
    fullDescription:
      'Seine Nehri’nin tam kıyısında, Louvre ve Notre-Dame’a yürüyüş mesafesinde konumlanan Cheval Blanc Paris; geniş cam pencereli aydınlık odaları, zarif spa alanı ve yüksek gastronomi restoranlarıyla çağdaş Paris zarafetini yaşatır.',
    amenities: [
      'Seine Manzaralı Odalar',
      '30m Kapalı Yüzme Havuzu',
      'Dior Spa Konsepti',
      'Panoramik Teras Restoran',
      'Ücretsiz Wi-Fi',
      '24 Saat Kişisel Asistan',
    ],
  },
  {
    id: 'four-seasons-hotel-george-v',
    name: 'Four Seasons Hotel George V',
    city: 'Paris',
    country: 'Fransa',
    district: 'Champs-Élysées · 8. Bölge',
    pricePerNight: 27800,
    originalPrice: 31500,
    dealDiscount: 12,
    deal: true,
    featured: true,
    rating: 4.9,
    reviewCount: 512,
    shortDescription:
      'Champs-Élysées yakınında 1928 tarihli saray mimarisi, ikonik çiçek aranjmanları ve mermer avlu.',
    fullDescription:
      'Paris’in en tanınmış lüks otellerinden Four Seasons Hotel George V, zamansız Fransız stili, özenle tasarlanmış çiçekli avlusu, huzurlu spa kompleksi ve zarif balkonlu süitleriyle kusursuz bir Paris deneyimi sunar.',
    amenities: [
      'Mermer Avlu & Çiçek Sanatı',
      'Kapalı Havuz & Spa',
      'Yüksek Gastronomi Restoranları',
      'Ücretsiz Wi-Fi',
      'Eyfel Manzaralı Süit Seçenekleri',
      'Vale & Concierge',
    ],
  },
  {
    id: 'le-bristol-paris',
    name: 'Le Bristol Paris',
    city: 'Paris',
    country: 'Fransa',
    district: 'Rue du Faubourg Saint-Honoré',
    pricePerNight: 25400,
    featured: false,
    rating: 4.9,
    reviewCount: 389,
    shortDescription:
      'Fransız saray geleneği, yemyeşil iç avlu bahçesi ve Paris çatılarına bakan ikonik kapalı havuz.',
    fullDescription:
      'Moda ve sanat caddesi Faubourg Saint-Honoré’de yer alan Le Bristol Paris, aydınlık klasik odaları, dingin Fransız bahçesi ve Eyfel yönüne bakan çatı katı havuzuyla zamansız bir Paris klasiğidir.',
    amenities: [
      'Çatı Katı Kapalı Havuz',
      'Geniş Fransız Avlu Bahçesi',
      'Spa & Wellness',
      'Fransız Pastanesi & Restoran',
      'Ücretsiz Wi-Fi',
      '24 Saat Concierge',
    ],
  },
  {
    id: 'shangri-la-paris',
    name: 'Shangri-La Paris',
    city: 'Paris',
    country: 'Fransa',
    district: 'Trocadéro · 16. Bölge',
    pricePerNight: 24600,
    featured: false,
    rating: 4.8,
    reviewCount: 334,
    shortDescription:
      'Eski prens konağında Eyfel Kulesi’ne doğrudan bakan teraslar, tarihi salonlar ve dingin spa.',
    fullDescription:
      'Trocadéro’ya komşu tarihi bir konakta hizmet veren Shangri-La Paris, yüksek tavanlı zarif odaları, doğal ışık alan kapalı yüzme havuzu ve Eyfel Kulesi’ni çerçeveleyen eşsiz balkonlarıyla romantik bir Paris atmosferi sunar.',
    amenities: [
      'Eyfel Kulesi Manzaralı Teraslar',
      'Doğal Işıklı Kapalı Havuz',
      'CHI Spa',
      'Fransız & Asya Mutfağı',
      'Ücretsiz Wi-Fi',
      '24 Saat Concierge',
    ],
  },

  // ================= DUBAİ (41-45) =================
  {
    id: 'atlantis-the-royal',
    name: 'Atlantis The Royal',
    city: 'Dubai',
    country: 'Birleşik Arap Emirlikleri',
    district: 'Palm Jumeirah',
    pricePerNight: 26500,
    featured: true,
    rating: 4.9,
    reviewCount: 540,
    shortDescription:
      'Palm Jumeirah’ta çarpıcı çağdaş mimari, gökyüzü sonsuzluk havuzu ve özel sahil deneyimi.',
    fullDescription:
      'Fütüristik mimarisiyle Dubai silüetine damga vuran Atlantis The Royal, yüksek katlarda konumlanan sonsuzluk havuzu, özel plajı, dünya şeflerinin restoranları ve ferah tasarım süitleriyle olağanüstü bir resort deneyimi sunar.',
    amenities: [
      'Gökyüzü Sonsuzluk Havuzu',
      'Özel Palm Jumeirah Plajı',
      'AWAKEN Spa & Wellness',
      'Seçkin Dünya Restoranları',
      'Ücretsiz Wi-Fi',
      'Su Parkı Erişimi',
    ],
  },
  {
    id: 'burj-al-arab',
    name: 'Burj Al Arab',
    city: 'Dubai',
    country: 'Birleşik Arap Emirlikleri',
    district: 'Jumeirah Kıyısı',
    pricePerNight: 29500,
    featured: true,
    rating: 4.9,
    reviewCount: 615,
    shortDescription:
      'Yelken formundaki simgesel mimari, tamamı dubleks panoramik süitler ve özel teras plajı.',
    fullDescription:
      'Dubai’nin dünya çapındaki sembolü Burj Al Arab, kendi özel adası üzerinde yükselen mimarisi, iki katlı geniş panoramik süitleri, denize uzanan güneşlenme terası ve seçkin misafirperverliğiyle benzersiz bir konaklama sunar.',
    amenities: [
      'Tamamı Dubleks Süitler',
      'Denize Uzanan Özel Teras & Havuz',
      'Talise Spa',
      'Özel Plaj Erişimi',
      'Ücretsiz Wi-Fi',
      '24 Saat Butler Servisi',
    ],
  },
  {
    id: 'jumeirah-zabeel-saray',
    name: 'Jumeirah Zabeel Saray',
    city: 'Dubai',
    country: 'Birleşik Arap Emirlikleri',
    district: 'Palm Jumeirah Batı Hilali',
    pricePerNight: 15400,
    originalPrice: 18500,
    dealDiscount: 17,
    deal: true,
    featured: false,
    rating: 4.7,
    reviewCount: 492,
    shortDescription:
      'Osmanlı saraylarından ilham alan görkemli iç mekanlar, dev hamam spa kompleksi ve sakin plaj.',
    fullDescription:
      'Palm Jumeirah’ın batı kıyısında konumlanan Jumeirah Zabeel Saray, el boyaması detaylar, mermer koridorlar, ödüllü Talise Ottoman Spa ve denizle buluşan sonsuzluk havuzuyla sıcak ve ihtişamlı bir tatil deneyimi sunar.',
    amenities: [
      'Talise Ottoman Spa & Hamam',
      'Sonsuzluk Havuzu & Özel Plaj',
      'Özel Sinema & Tiyatro',
      'Zengin Restoran Seçkisi',
      'Ücretsiz Wi-Fi',
      'Çocuk Kulübü',
    ],
  },
  {
    id: 'palazzo-versace-dubai',
    name: 'Palazzo Versace Dubai',
    city: 'Dubai',
    country: 'Birleşik Arap Emirlikleri',
    district: 'Jaddaf Waterfront · Dubai Creek',
    pricePerNight: 14800,
    featured: false,
    rating: 4.7,
    reviewCount: 380,
    shortDescription:
      '16. yüzyıl İtalyan sarayı esintileri, mozaik lagün havuzları ve Dubai Creek kıyısında tasarım lüksü.',
    fullDescription:
      'Moda ve mimari zarafeti birleştiren Palazzo Versace Dubai, peyzajlı bahçelerle çevrili üç açık lagün havuzu, özel tasarım iç mekanları ve Dubai Creek manzaralı teraslarıyla dikkat çeker.',
    amenities: [
      'Üç Mozaik Lagün Havuzu',
      'Spa & Fitness Merkezi',
      'İtalyan & Dünya Mutfağı',
      'Ücretsiz Wi-Fi',
      'Su Kıyısı Yürüyüş Yolu',
      'Vale Park',
    ],
  },
  {
    id: 'jumeirah-beach-hotel',
    name: 'Jumeirah Beach Hotel',
    city: 'Dubai',
    country: 'Birleşik Arap Emirlikleri',
    district: 'Umm Suqeim · Jumeirah',
    pricePerNight: 16200,
    featured: false,
    rating: 4.8,
    reviewCount: 528,
    shortDescription:
      'Dalga formlu ikonik aile resortu, geniş özel plaj, beş farklı havuz ve kesintisiz körfez manzarası.',
    fullDescription:
      'Kırılan bir dalga şeklindeki mimarisiyle tanınan Jumeirah Beach Hotel, tamamı deniz manzaralı ferah odaları, geniş plaj hattı, aile dostu havuz alanları ve su sporları olanaklarıyla her yaştan misafire hitap eder.',
    amenities: [
      'Geniş Özel Plaj',
      '5 Açık Yüzme Havuzu',
      'Talise Spa & Spor Kulübü',
      'Aile & Çocuk Aktiviteleri',
      'Ücretsiz Wi-Fi',
      'Çoklu Restoran & Cafe',
    ],
  },

  // ================= BARCELONA (46-50) =================
  {
    id: 'hotel-arts-barcelona',
    name: 'Hotel Arts Barcelona',
    city: 'Barcelona',
    country: 'İspanya',
    district: 'Port Olímpic · Sahil',
    pricePerNight: 16900,
    featured: true,
    rating: 4.8,
    reviewCount: 416,
    shortDescription:
      'Akdeniz’e sıfır cam ve çelik kule, bahçe içinde açık havuz ve 43. katta panoramik spa.',
    fullDescription:
      'Barcelona sahil silüetinin simgelerinden Hotel Arts, modern sanat eserleriyle süslü ortak alanları, doğrudan plaja açılan bahçesi ve gökyüzündeki spa deneyimiyle hem şehir hem deniz tatilini bir araya getirir.',
    amenities: [
      'Sahil Bahçesi & Açık Havuz',
      '43. Kat Panoramik Spa',
      'Akdeniz Gastronomi Restoranı',
      'Ücretsiz Wi-Fi',
      'Fitness Merkezi',
      '24 Saat Concierge',
    ],
  },
  {
    id: 'mercer-hotel-barcelona',
    name: 'Mercer Hotel Barcelona',
    city: 'Barcelona',
    country: 'İspanya',
    district: 'Gotik Mahalle (Barri Gòtic)',
    pricePerNight: 15200,
    featured: false,
    rating: 4.9,
    reviewCount: 248,
    shortDescription:
      'Antik Roma surlarının kalıntıları içinde sakin butik şıklık, portakal ağaçlı avlu ve çatı havuzu.',
    fullDescription:
      'Gotik Mahalle’nin dar taş sokaklarında gizlenen Mercer Hotel Barcelona, tarihi taş duvarları minimalist İspanyol tasarımıyla harmanlar. Sakin portakal bahçesi ve çatıdaki dinlenme havuzuyla benzersiz bir butik atmosfer sunar.',
    amenities: [
      'Çatı Terası & Dalma Havuzu',
      'Portakal Ağaçlı İç Avlu',
      'Katalan Mutfağı Restoranı',
      'Ücretsiz Wi-Fi',
      'Tarihi Mimari Doku',
      '24 Saat Resepsiyon',
    ],
  },
  {
    id: 'hotel-el-palace-barcelona',
    name: 'Hotel El Palace Barcelona',
    city: 'Barcelona',
    country: 'İspanya',
    district: 'Eixample',
    pricePerNight: 14600,
    originalPrice: 17500,
    dealDiscount: 17,
    deal: true,
    featured: false,
    rating: 4.8,
    reviewCount: 368,
    shortDescription:
      '1919’dan bu yana klasik Barcelona görkemi, yemyeşil çatı bahçesi ve sanat temalı süitler.',
    fullDescription:
      'Eixample’nin merkezinde konumlanan Hotel El Palace Barcelona, neoklasik zarafeti, 1.500 m²’lik yemyeşil çatı bahçesi, sezonluk havuzu ve sıcak klasik salonlarıyla unutulmaz bir şehir konaklaması sunar.',
    amenities: [
      'Yemyeşil Çatı Bahçesi & Havuz',
      'Mayan Luxury Spa',
      'Klasik Çay & Lounge Salonu',
      'Ücretsiz Wi-Fi',
      'Fitness Stüdyosu',
      '24 Saat Concierge',
    ],
  },
  {
    id: 'mandarin-oriental-barcelona',
    name: 'Mandarin Oriental, Barcelona',
    city: 'Barcelona',
    country: 'İspanya',
    district: 'Passeig de Gràcia',
    pricePerNight: 21200,
    featured: false,
    rating: 4.9,
    reviewCount: 312,
    shortDescription:
      'Passeig de Gràcia üzerinde ödüllü iç tasarım, çatı dalma havuzu ve dingin mimosa bahçesi.',
    fullDescription:
      'Gaudí yapılarının komşusu Passeig de Gràcia bulvarında yer alan Mandarin Oriental, Barcelona; aydınlık çağdaş odaları, şehre bakan şık çatı terası ve sakin spa alanıyla modern Barcelona’nın zarif yüzünü yansıtır.',
    amenities: [
      'Çatı Terası & Havuz',
      'Mimosa İç Bahçe',
      'Spa & Kapalı Havuz',
      'Seçkin Restoranlar',
      'Ücretsiz Wi-Fi',
      '24 Saat Concierge',
    ],
  },
  {
    id: 'w-barcelona',
    name: 'W Barcelona',
    city: 'Barcelona',
    country: 'İspanya',
    district: 'Barceloneta Sahili',
    pricePerNight: 15800,
    featured: false,
    rating: 4.6,
    reviewCount: 590,
    shortDescription:
      'Barceloneta sahilinde ikonik yelken mimarisi, denize sıfır havuz terası ve enerjik Akdeniz yaşamı.',
    fullDescription:
      'Akdeniz’in hemen kıyısında yükselen W Barcelona, tabandan tavana cam pencereli odaları, doğrudan plaj erişimi, canlı WET Deck havuz terası ve panoramik şehir-deniz manzarasıyla dinamik bir Barcelona deneyimi sunar.',
    amenities: [
      'Doğrudan Barceloneta Plaj Erişimi',
      'Açık Havuz Terası',
      'Spa & Modern Fitness',
      'Panoramik Çatı Lounge',
      'Ücretsiz Wi-Fi',
      '24 Saat Oda Servisi',
    ],
  },
];

function createRooms(basePrice, index) {
  const stdImg = ROOM_STANDARD_IMAGES[index % ROOM_STANDARD_IMAGES.length];
  const dlxImg = ROOM_DELUXE_IMAGES[(index + 3) % ROOM_DELUXE_IMAGES.length];
  const suiteImg = ROOM_SUITE_IMAGES[(index + 5) % ROOM_SUITE_IMAGES.length];

  const round100 = (n) => Math.round(n / 100) * 100;

  return [
    {
      id: 'standart',
      name: 'Standart Oda',
      shortDescription:
        'Doğal tonlarda modern dekorasyon, rahat çift kişilik yatak, yağmur duşlu mermer banyo ve sessiz çalışma köşesi.',
      capacity: 2,
      size: '34 m²',
      bedType: '1 Büyük Çift Kişilik Yatak (Queen)',
      pricePerNight: basePrice,
      image: stdImg,
      highlights: ['Ücretsiz Wi-Fi', 'Kahve Makinesi', 'Akıllı TV', 'Klima'],
    },
    {
      id: 'deluxe',
      name: 'Deluxe Oda',
      shortDescription:
        'Daha geniş oturma alanı, manzaralı Fransız balkon veya panoramik pencere, derin küvetli banyo ve ayrıcalıklı ikramlar.',
      capacity: 3,
      size: '48 m²',
      bedType: '1 King Yatak + Dinlenme Kanepesi',
      pricePerNight: round100(basePrice * 1.35),
      image: dlxImg,
      highlights: ['Panoramik Manzara', 'Geniş Oturma Alanı', 'Küvet & Yağmur Duş', 'Ücretsiz Wi-Fi'],
    },
    {
      id: 'suit',
      name: 'Suit Oda',
      shortDescription:
        'Ayrı salon ve yatak odası, özel teras veya köşe manzara, seçkin banyo ürünleri ve maksimum konforlu yaşam alanı.',
      capacity: 4,
      size: '78 m²',
      bedType: '1 King Yatak + Ayrı Salon Alanı',
      pricePerNight: round100(basePrice * 1.95),
      image: suiteImg,
      highlights: ['Ayrı Salon', 'Özel Teras / Köşe Manzara', 'Öncelikli Check-in', 'Lüks Banyo'],
    },
  ];
}

export const HOTELS = RAW_HOTELS.map((hotel, idx) => {
  const primaryImage = UNIQUE_HOTEL_COVERS[idx];
  const fallbackImage = CITY_COVERS[hotel.city] || GALLERY_EXTRAS[idx % GALLERY_EXTRAS.length];
  const rooms = createRooms(hotel.pricePerNight, idx);

  const gallery = [
    primaryImage,
    GALLERY_EXTRAS[idx % GALLERY_EXTRAS.length],
    GALLERY_EXTRAS[(idx + 7) % GALLERY_EXTRAS.length],
    rooms[2].image,
  ];

  return {
    ...hotel,
    index: idx + 1,
    image: primaryImage,
    fallbackImage,
    gallery,
    rooms,
    coordinates: getHotelCoordinates(hotel.id, hotel.city),
  };
});

export const CITIES = [
  {
    name: 'İstanbul',
    country: 'Türkiye',
    tagline: 'Boğaz kıyısında saraylar ve tarihi yarımada',
    image: CITY_COVERS['İstanbul'],
  },
  {
    name: 'Antalya',
    country: 'Türkiye',
    tagline: 'Akdeniz’in en seçkin golf ve sahil resortları',
    image: CITY_COVERS['Antalya'],
  },
  {
    name: 'Kapadokya',
    country: 'Türkiye',
    tagline: 'Taş mimari, vadiler ve gün doğumu balonları',
    image: CITY_COVERS['Kapadokya'],
  },
  {
    name: 'Bodrum',
    country: 'Türkiye',
    tagline: 'Ege koylarında dingin tasarım ve özel plajlar',
    image: CITY_COVERS['Bodrum'],
  },
  {
    name: 'Roma',
    country: 'İtalya',
    tagline: 'Ebedi şehirde klasik saraylar ve gizli bahçeler',
    image: CITY_COVERS['Roma'],
  },
  {
    name: 'Paris',
    country: 'Fransa',
    tagline: 'Seine kıyısında zamansız şıklık ve gastronomi',
    image: CITY_COVERS['Paris'],
  },
  {
    name: 'Dubai',
    country: 'Birleşik Arap Emirlikleri',
    tagline: 'İkonik silüet, gökyüzü havuzları ve sahil lüksü',
    image: CITY_COVERS['Dubai'],
  },
  {
    name: 'Barcelona',
    country: 'İspanya',
    tagline: 'Akdeniz enerjisi, sanat ve çatı terasları',
    image: CITY_COVERS['Barcelona'],
  },
].map((city) => {
  const cityHotels = HOTELS.filter((h) => h.city === city.name);
  const minPrice = Math.min(...cityHotels.map((h) => h.pricePerNight));
  return {
    ...city,
    count: cityHotels.length,
    minPrice,
  };
});

export function getHotelById(id) {
  return HOTELS.find((h) => h.id === id) || null;
}

export function getFeaturedHotels() {
  return HOTELS.filter((h) => h.featured);
}

export function getDealHotels() {
  return HOTELS.filter((h) => h.deal);
}
