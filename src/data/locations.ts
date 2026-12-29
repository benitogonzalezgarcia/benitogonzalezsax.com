import { slugify } from '../lib/typography';

export interface CityContent {
  trustPoints: string[];
  bio: string[];
  // Listed before the general venues.
  venues: string[];
  serviceDescription: string;
  // Ceremonia, cóctel, banquete, barra libre.
  moments: [string, string, string, string];
  extrasIntro: string;
  extras: string[];
  answerBlockIntro: string;
  offer: string;
  transform: string;
  testimonialsTitle: string;
  testimonialsDescription: string;
  testimonials: Array<{ name: string; role: string; quote: string; avatar?: string }>;
  // False when `testimonials` is the full list.
  addGeneralTestimonials: boolean;
  repertoire: {
    intro: string;
    moments: Array<{ title: string; description: string }>;
    closing: string;
  };
  // Replaces the default booking answer in the FAQs.
  bookingAnswer?: string;
  videos: Array<{ id: string; title: string; description: string }>;
}

export interface LocationEntry {
  slug: string;
  city: string;
  province: string;
  autonomousCommunity: string;
  latitude: number;
  longitude: number;
  nearbyAreas: string[];
  serviceAngle: string;
  localIntro: string;
  faqAngle: string;
  testimonialTag: string;
  serviceContext: string;
  logisticsAngle: string;
  musicAngle: string;
  bookingAngle: string;
  venueStyle: string;
  proofHighlights: string[];
  faqVariants: {
    price: string;
    fit: string;
    travel: string;
    timing: string;
    personalization: string;
  };
  repertoireAngle: string;
  videoAngle: string;
  packAngle: string;
  testimonialAngle: string;
  cityIntentVariant: string;
  rolloutPhase: 1 | 2 | 3;
  relatedSlugs: string[];
  // Required to launch a Spanish city page.
  content?: CityContent;
}

export const placeWithProvince = ({ city, province }: Pick<LocationEntry, 'city' | 'province'>) =>
  city === province ? city : `${city}, ${province}`;

type Seed = [
  city: string,
  province: string,
  autonomousCommunity: string,
  latitude: number,
  longitude: number,
  nearbyAreas: string[],
  serviceAngle: string,
  localIntro: string,
  faqAngle: string,
  testimonialTag: string,
  rolloutPhase: 1 | 2 | 3,
  relatedSlugs: string[],
];

const createLocation = (seed: Seed): LocationEntry => {
  const city = seed[0];
  const province = seed[1];
  const nearbyAreas = seed[5];
  const serviceAngle = seed[6];
  const localIntro = seed[7];
  const faqAngle = seed[8];

  return {
    city,
    province,
    autonomousCommunity: seed[2],
    latitude: seed[3],
    longitude: seed[4],
    nearbyAreas,
    serviceAngle,
    localIntro,
    faqAngle,
    testimonialTag: seed[9],
    serviceContext: localIntro,
    logisticsAngle: `La propuesta se adapta al tipo de espacio, la coordinación con el lugar de celebración y la logística habitual de bodas en ${city}.`,
    musicAngle: `El directo funciona muy bien en ${city} cuando la boda necesita pasar de una atmósfera elegante a una fiesta con más energía sin perder coherencia.`,
    bookingAngle: `Lo más útil para cerrar una propuesta en ${city} es compartir fecha, lugar, momentos de actuación y el ambiente que queréis crear.`,
    venueStyle: `organizadores de bodas, fincas, hoteles y espacios de boda de ${province}`,
    proofHighlights: [
      localIntro,
      `Cobertura habitual en ${city} y zonas cercanas como ${nearbyAreas.join(', ')}.`,
      `Montaje adaptable a ceremonia, cóctel, banquete, barra libre y formato Saxo + DJ en ${city}.`,
    ],
    faqVariants: {
      price: `El presupuesto en ${city} depende de la fecha, el lugar, la duración y si queréis uno o varios momentos de actuación.`,
      fit: `En ${city} el saxo encaja muy bien cuando buscáis elegancia en la ceremonia, buen ambiente en el cóctel y una entrada potente en la fiesta.`,
      travel: `Me desplazo a bodas en ${placeWithProvince({ city, province })} y zonas cercanas como ${nearbyAreas.join(', ')}, coordinando horarios, montaje y desplazamiento con cada espacio.`,
      timing: `En ${city} conviene consultar disponibilidad cuanto antes, sobre todo para primavera, verano y sábados con más demanda.`,
      personalization: `El repertorio y la intensidad del directo se ajustan en ${city} al tipo de boda, al espacio y al momento que queréis destacar.`,
    },
    repertoireAngle: `Una selección orientativa para entender qué repertorio suele encajar mejor en bodas de ${city}, desde momentos emotivos hasta fiesta final.`,
    videoAngle: `Vídeos reales para ver cómo suena el saxo en bodas y eventos de un estilo parecido al que muchas parejas buscan en ${city}.`,
    packAngle: `Dos formas de reservar el servicio en ${city}: una más cerrada y otra más personalizada, según el protagonismo que queráis dar al saxo en la boda.`,
    testimonialAngle: `Opiniones reales que ayudan a entender cómo se vive el directo cuando el servicio se adapta al ritmo de una boda en ${city}.`,
    cityIntentVariant: `saxofonista para bodas en ${city}`,
    rolloutPhase: seed[10],
    relatedSlugs: seed[11],
    slug: `saxofonista-para-bodas-en-${slugify(city)}`,
  };
};

export const ACTIVE_ROLLOUT_PHASE = 1;

const seeds: Seed[] = [
  [
    'A Coruña',
    'A Coruña',
    'Galicia',
    43.3623,
    -8.4115,
    ['Ferrol', 'Santiago de Compostela', 'Arteixo'],
    'bodas elegantes en pazos, fincas y celebraciones urbanas de la costa gallega',
    'Trabajo bodas en A Coruña con repertorios que funcionan tanto en espacios junto al mar como en pazos y celebraciones urbanas.',
    'desplazamiento por la costa coruñesa y coordinación con espacios de boda',
    'Boda en Galicia',
    3,
    ['saxofonista-para-bodas-en-lugo', 'saxofonista-para-bodas-en-pontevedra'],
  ],
  [
    'Albacete',
    'Albacete',
    'Castilla-La Mancha',
    38.9942,
    -1.8585,
    ['La Roda', 'Almansa', 'Hellín'],
    'bodas en haciendas, salones y fincas de Castilla-La Mancha con un directo elegante',
    'Ofrezco saxofón para bodas en Albacete pensado para parejas que quieren una entrada elegante, un cóctel con ritmo y una fiesta final memorable.',
    'cobertura por la provincia de Albacete y combinaciones saxo + DJ',
    'Boda en Castilla-La Mancha',
    1,
    ['saxofonista-para-bodas-en-murcia', 'saxofonista-para-bodas-en-alicante', 'saxofonista-para-bodas-en-valencia'],
  ],
  [
    'Alicante',
    'Alicante',
    'Comunidad Valenciana',
    38.3452,
    -0.481,
    ['Elche', 'Benidorm', 'Altea'],
    'bodas junto al mar, fincas de interior y celebraciones de destino con saxo en directo',
      'Trabajo bodas en Alicante con formatos flexibles para ceremonias, cócteles al aire libre, espacios junto al mar y barras libres donde el saxo necesita sonar con energía y elegancia.',
    'bodas de destino en Alicante, desplazamiento y coordinación con DJs del espacio',
    'Boda en Alicante',
    1,
    ['saxofonista-para-bodas-en-murcia', 'saxofonista-para-bodas-en-valencia', 'saxofonista-para-bodas-en-albacete'],
  ],
  [
    'Almería',
    'Almería',
    'Andalucía',
    36.834,
    -2.4637,
    ['Roquetas de Mar', 'El Ejido', 'Aguadulce'],
    'bodas mediterráneas con saxo en cóctel, cena y fiesta final',
    'Llevo un formato pensado para bodas en Almería donde el clima, las terrazas y los espacios abiertos piden una música elegante y adaptable al ambiente.',
    'cobertura en la provincia de Almería y repertorio para bodas costeras',
    'Boda en Andalucía',
    1,
    ['saxofonista-para-bodas-en-malaga', 'saxofonista-para-bodas-en-murcia', 'saxofonista-para-bodas-en-granada'],
  ],
  [
    'Ávila',
    'Ávila',
    'Castilla y León',
    40.6566,
    -4.6812,
    ['Arenas de San Pedro', 'Arévalo', 'El Barraco'],
    'bodas en hoteles históricos, fincas y entornos monumentales',
    'En Ávila adapto el directo para ceremonias emotivas, cócteles tranquilos y fiestas con más ritmo en espacios históricos y fincas de la provincia.',
    'logística en entornos patrimoniales y reserva con antelación',
    'Boda en Castilla y León',
    3,
    ['saxofonista-para-bodas-en-valladolid', 'saxofonista-para-bodas-en-segovia'],
  ],
  [
    'Badajoz',
    'Badajoz',
    'Extremadura',
    38.8794,
    -6.9707,
    ['Mérida', 'Don Benito', 'Almendralejo'],
    'bodas con un directo elegante para cortijos, hoteles y grandes celebraciones',
    'Ofrezco saxo para bodas en Badajoz con planteamientos personalizados para ceremonia, cóctel, banquete y fiesta final.',
    'desplazamiento por Extremadura y personalización del repertorio',
    'Boda en Extremadura',
    3,
    ['saxofonista-para-bodas-en-caceres', 'saxofonista-para-bodas-en-sevilla'],
  ],
  [
    'Barcelona',
    'Barcelona',
    'Cataluña',
    41.3874,
    2.1686,
    ['Sitges', 'Mataró', 'Sant Cugat del Vallès'],
    'bodas urbanas, de destino y celebraciones premium con saxo para cada momento',
    'Trabajo bodas en Barcelona para parejas que quieren una puesta en escena cuidada, repertorio moderno y una actuación que eleve tanto el cóctel como la fiesta.',
      'coordinación con organizadores de bodas y espacios premium de Barcelona',
    'Boda en Barcelona',
    1,
    ['saxofonista-para-bodas-en-valencia', 'saxofonista-para-bodas-en-palma'],
  ],
  [
    'Bilbao',
    'Bizkaia',
    'País Vasco',
    43.263,
    -2.935,
    ['Getxo', 'Barakaldo', 'Durango'],
    'bodas modernas y celebraciones elegantes en Bizkaia con saxo en directo',
    'En Bilbao ofrezco un formato de saxo para bodas que funciona muy bien en hoteles, fincas, clubs y espacios con una producción cuidada.',
    'viajes al País Vasco, repertorio y coordinación técnica',
    'Boda en Bizkaia',
    2,
    ['saxofonista-para-bodas-en-vitoria-gasteiz', 'saxofonista-para-bodas-en-donostia-san-sebastian'],
  ],
  [
    'Burgos',
    'Burgos',
    'Castilla y León',
    42.3439,
    -3.6969,
    ['Aranda de Duero', 'Miranda de Ebro', 'Lerma'],
    'bodas en fincas, monasterios y hoteles con una actuación de saxo muy adaptable',
    'Llevo mi servicio de saxo para bodas a Burgos con repertorios para ceremonias emotivas, cócteles fluidos y barras libres más potentes.',
    'montaje en espacios de boda de Burgos y desplazamiento',
    'Boda en Burgos',
    3,
    ['saxofonista-para-bodas-en-valladolid', 'saxofonista-para-bodas-en-logrono'],
  ],
  [
    'Cáceres',
    'Cáceres',
    'Extremadura',
    39.4762,
    -6.3708,
    ['Plasencia', 'Trujillo', 'Miajadas'],
    'bodas con atmósfera elegante en palacios, hoteles y fincas extremeñas',
    'Trabajo bodas en Cáceres con un enfoque muy musical y visual, ideal para parejas que buscan un directo elegante y fácil de integrar en el timing del día.',
    'cobertura en Cáceres, Trujillo y zonas de boda de Extremadura',
    'Boda en Cáceres',
    3,
    ['saxofonista-para-bodas-en-badajoz', 'saxofonista-para-bodas-en-salamanca'],
  ],
  [
    'Cádiz',
    'Cádiz',
    'Andalucía',
    36.5271,
    -6.2886,
    ['Jerez de la Frontera', 'El Puerto de Santa María', 'Chiclana de la Frontera'],
    'bodas junto al mar y celebraciones andaluzas con saxo para cóctel y fiesta',
      'Ofrezco saxo para bodas en Cádiz con formatos que funcionan muy bien en celebraciones junto al mar, fincas, bodegas y hoteles con fiesta final.',
    'bodas en la costa gaditana, timing y repertorio',
    'Boda en Cádiz',
    1,
    ['saxofonista-para-bodas-en-sevilla', 'saxofonista-para-bodas-en-malaga', 'saxofonista-para-bodas-en-cordoba', 'saxofonista-para-bodas-en-huelva'],
  ],
  [
    'Castellón de la Plana',
    'Castellón',
    'Comunidad Valenciana',
    39.9864,
    -0.0513,
    ['Benicàssim', 'Vila-real', 'Oropesa del Mar'],
    'bodas mediterráneas con saxo para cóctel, banquete y barra libre',
    'En Castellón de la Plana llevo un servicio de saxo para bodas diseñado para terrazas, fincas y celebraciones frente al mar o en el interior.',
    'cobertura en Castellón, Benicàssim y entorno',
    'Boda en Castellón',
    2,
    ['saxofonista-para-bodas-en-valencia', 'saxofonista-para-bodas-en-tarragona'],
  ],
  [
    'Ciudad Real',
    'Ciudad Real',
    'Castilla-La Mancha',
    38.9864,
    -3.9291,
    ['Puertollano', 'Alcázar de San Juan', 'Valdepeñas'],
    'bodas manchegas con saxo elegante para ceremonia, cóctel y fiesta',
    'Trabajo bodas en Ciudad Real con un repertorio adaptable para espacios rurales, fincas y hoteles donde cada momento necesita una energía distinta.',
    'cobertura provincial y reserva para fechas clave',
    'Boda en Castilla-La Mancha',
    3,
    ['saxofonista-para-bodas-en-toledo', 'saxofonista-para-bodas-en-albacete'],
  ],
  [
    'Córdoba',
    'Córdoba',
    'Andalucía',
    37.8882,
    -4.7794,
    ['Lucena', 'Puente Genil', 'Priego de Córdoba'],
    'bodas en haciendas, cortijos y espacios históricos con un directo elegante',
    'En Córdoba llevo el saxo a bodas donde la ceremonia, el cóctel y la fiesta necesitan una progresión musical muy bien pensada.',
    'cócteles en patios, haciendas y espacios de boda de Córdoba',
    'Boda en Córdoba',
    1,
    ['saxofonista-para-bodas-en-sevilla', 'saxofonista-para-bodas-en-granada', 'saxofonista-para-bodas-en-malaga', 'saxofonista-para-bodas-en-jaen'],
  ],
  [
    'Cuenca',
    'Cuenca',
    'Castilla-La Mancha',
    40.0704,
    -2.1374,
    ['Tarancón', 'Motilla del Palancar', 'San Clemente'],
    'bodas en espacios con encanto y fincas de interior con saxo en directo',
    'Ofrezco saxo para bodas en Cuenca con una propuesta flexible para parejas que valoran la elegancia del directo y una buena coordinación con el evento.',
    'desplazamiento a fincas y hoteles de boda en Cuenca',
    'Boda en Cuenca',
    3,
    ['saxofonista-para-bodas-en-madrid', 'saxofonista-para-bodas-en-valencia'],
  ],
  [
    'Donostia-San Sebastián',
    'Gipuzkoa',
    'País Vasco',
    43.3183,
    -1.9812,
    ['Hondarribia', 'Irún', 'Zarautz'],
    'bodas premium junto al mar y celebraciones cuidadas en Gipuzkoa',
    'Trabajo bodas en Donostia-San Sebastián con repertorios elegantes y modernos, pensados para cócteles con estilo y fiestas con mucha presencia escénica.',
      'bodas premium en Gipuzkoa y coordinación con organizadores',
    'Boda en Gipuzkoa',
    2,
    ['saxofonista-para-bodas-en-bilbao', 'saxofonista-para-bodas-en-vitoria-gasteiz'],
  ],
  [
    'Girona',
    'Girona',
    'Cataluña',
    41.9794,
    2.8214,
    ['Costa Brava', 'Figueres', 'Blanes'],
    'bodas de destino y celebraciones en fincas y hoteles con saxo en directo',
    'Ofrezco saxo para bodas en Girona y la Costa Brava con una actuación pensada para bodas de destino, hoteles boutique y fincas con mucho encanto.',
    'bodas de destino en Girona y Costa Brava',
    'Boda en Girona',
    2,
    ['saxofonista-para-bodas-en-barcelona', 'saxofonista-para-bodas-en-tarragona'],
  ],
  [
    'Granada',
    'Granada',
    'Andalucía',
    37.1773,
    -3.5986,
    ['Motril', 'Loja', 'Almuñécar'],
    'bodas con mucha personalidad en cármenes, hoteles y espacios con vistas',
    'En Granada trabajo bodas donde la ambientación y la emoción son tan importantes como la música, con saxo para ceremonia, cóctel y fiesta.',
    'bodas en Granada capital, Sierra Nevada y costa',
    'Boda en Granada',
    1,
    ['saxofonista-para-bodas-en-malaga', 'saxofonista-para-bodas-en-almeria', 'saxofonista-para-bodas-en-cordoba', 'saxofonista-para-bodas-en-jaen'],
  ],
  [
    'Guadalajara',
    'Guadalajara',
    'Castilla-La Mancha',
    40.6333,
    -3.167,
    ['Azuqueca de Henares', 'Sigüenza', 'Cabanillas del Campo'],
    'bodas en fincas y espacios de interior con una propuesta musical versátil',
    'Llevo mi servicio de saxo para bodas a Guadalajara con formatos fáciles de adaptar al cóctel, al banquete y a la fiesta final.',
    'desplazamiento desde Murcia y trabajo en corredores de bodas cercanos a Madrid',
    'Boda en Guadalajara',
    3,
    ['saxofonista-para-bodas-en-madrid', 'saxofonista-para-bodas-en-cuenca'],
  ],
  [
    'Huelva',
    'Huelva',
    'Andalucía',
    37.2614,
    -6.9447,
    ['Punta Umbría', 'Lepe', 'El Rompido'],
    'bodas costeras y celebraciones andaluzas con saxo elegante y festivo',
      'Trabajo bodas en Huelva con una propuesta de saxo ideal para espacios junto al mar, fincas, hoteles y celebraciones con muy buena energía.',
    'desplazamiento a la costa onubense y repertorio adaptable',
    'Boda en Huelva',
    1,
    ['saxofonista-para-bodas-en-sevilla', 'saxofonista-para-bodas-en-cadiz', 'saxofonista-para-bodas-en-malaga'],
  ],
  [
    'Huesca',
    'Huesca',
    'Aragón',
    42.1362,
    -0.4087,
    ['Jaca', 'Barbastro', 'Monzón'],
    'bodas de interior y celebraciones con vistas donde el directo suma elegancia',
    'Ofrezco saxo para bodas en Huesca con repertorio pensado para ceremonias emotivas, cócteles con clase y barras libres más animadas.',
    'logística en bodas de Huesca y zonas de montaña',
    'Boda en Aragón',
    3,
    ['saxofonista-para-bodas-en-zaragoza', 'saxofonista-para-bodas-en-lleida'],
  ],
  [
    'Jaén',
    'Jaén',
    'Andalucía',
    37.7796,
    -3.7849,
    ['Úbeda', 'Baeza', 'Linares'],
    'bodas en haciendas y fincas con un directo elegante y flexible',
    'En Jaén adapto el saxo para bodas a ceremonias íntimas, cócteles largos y fiestas donde el saxo convive muy bien con DJ o pista abierta.',
    'bodas en Jaén, Úbeda y Baeza con repertorio personalizado',
    'Boda en Jaén',
    1,
    ['saxofonista-para-bodas-en-cordoba', 'saxofonista-para-bodas-en-granada', 'saxofonista-para-bodas-en-malaga'],
  ],
  [
    'León',
    'León',
    'Castilla y León',
    42.5987,
    -5.5671,
    ['Ponferrada', 'Astorga', 'La Bañeza'],
    'bodas con una ambientación cuidada en hoteles, fincas y espacios históricos',
    'Trabajo bodas en León con una propuesta de saxo pensada para momentos elegantes y para fiestas con más intensidad cuando llega la barra libre.',
    'desplazamiento por León y reserva para fechas altas',
    'Boda en León',
    3,
    ['saxofonista-para-bodas-en-valladolid', 'saxofonista-para-bodas-en-oviedo'],
  ],
  [
    'Lleida',
    'Lleida',
    'Cataluña',
    41.6176,
    0.62,
    ['La Seu d’Urgell', 'Mollerussa', 'Balaguer'],
    'bodas de interior y celebraciones en fincas con saxo en directo',
    'Ofrezco saxo para bodas en Lleida con un repertorio que acompaña ceremonia, cóctel y una fiesta final con un punto más actual.',
    'logística y desplazamiento para bodas en la provincia de Lleida',
    'Boda en Lleida',
    3,
    ['saxofonista-para-bodas-en-zaragoza', 'saxofonista-para-bodas-en-barcelona'],
  ],
  [
    'Logroño',
    'La Rioja',
    'La Rioja',
    42.4627,
    -2.4449,
    ['Haro', 'Calahorra', 'Santo Domingo de la Calzada'],
    'bodas entre bodegas, fincas y hoteles con una actuación elegante',
    'Trabajo bodas en Logroño con saxo para parejas que buscan una atmósfera elegante, una buena selección musical y una puesta en escena profesional.',
    'bodas en bodegas riojanas y desplazamiento por la provincia',
    'Boda en La Rioja',
    3,
    ['saxofonista-para-bodas-en-vitoria-gasteiz', 'saxofonista-para-bodas-en-zaragoza'],
  ],
  [
    'Lugo',
    'Lugo',
    'Galicia',
    43.0123,
    -7.5559,
    ['Monforte de Lemos', 'Sarria', 'Ribadeo'],
    'bodas gallegas en pazos, hoteles y espacios de interior con saxo en vivo',
    'Ofrezco saxo para bodas en Lugo con un enfoque adaptable para celebraciones tradicionales, fincas y bodas más modernas con DJ.',
    'desplazamiento por la provincia de Lugo y zonas de enlace',
    'Boda en Lugo',
    3,
    ['saxofonista-para-bodas-en-a-coruna', 'saxofonista-para-bodas-en-ourense'],
  ],
  [
    'Madrid',
    'Madrid',
    'Comunidad de Madrid',
    40.4168,
    -3.7038,
    ['Alcalá de Henares', 'Pozuelo de Alarcón', 'San Lorenzo de El Escorial'],
    'bodas urbanas, fincas exclusivas y celebraciones premium con saxo para cada bloque del día',
      'Trabajo bodas en Madrid para parejas y organizadores que buscan un saxo en directo elegante, moderno y fácil de integrar en producciones de alto nivel.',
      'coordinación con organizadores, DJs y espacios premium en Madrid',
    'Boda en Madrid',
    1,
    ['saxofonista-para-bodas-en-valladolid', 'saxofonista-para-bodas-en-valencia'],
  ],
  [
    'Málaga',
    'Málaga',
    'Andalucía',
    36.7213,
    -4.4214,
    ['Marbella', 'Estepona', 'Nerja'],
    'bodas de destino en la Costa del Sol con saxo para cóctel, cena y fiesta',
      'Ofrezco saxo para bodas en Málaga con un formato muy bien preparado para espacios junto al mar, fincas premium, hoteles y bodas internacionales.',
    'bodas de destino en Málaga y coordinación con producciones premium',
    'Boda en Málaga',
    1,
    ['saxofonista-para-bodas-en-sevilla', 'saxofonista-para-bodas-en-granada', 'saxofonista-para-bodas-en-cadiz'],
  ],
  [
    'Murcia',
    'Murcia',
    'Región de Murcia',
    37.9922,
    -1.1307,
    ['Cartagena', 'Molina de Segura', 'Lorca'],
    'bodas en fincas, haciendas y celebraciones mediterráneas con saxo en directo',
    'Trabajo bodas en Murcia con una propuesta muy enfocada al cóctel, la ceremonia civil, la entrada al banquete y la barra libre junto a DJ.',
    'disponibilidad en Murcia, fincas cercanas y formatos saxo + DJ',
    'Boda en Murcia',
    1,
    ['saxofonista-para-bodas-en-alicante', 'saxofonista-para-bodas-en-valencia', 'saxofonista-para-bodas-en-albacete'],
  ],
  [
    'Ourense',
    'Ourense',
    'Galicia',
    42.3358,
    -7.8639,
    ['Verín', 'O Barco de Valdeorras', 'Ribadavia'],
    'bodas con un directo elegante en pazos, hoteles y fincas gallegas',
    'En Ourense adapto el saxo para bodas a ceremonias emotivas, cócteles relajados y momentos de fiesta con mucha interacción.',
    'cobertura por Ourense y zonas de interior de Galicia',
    'Boda en Ourense',
    3,
    ['saxofonista-para-bodas-en-lugo', 'saxofonista-para-bodas-en-pontevedra'],
  ],
  [
    'Oviedo',
    'Asturias',
    'Principado de Asturias',
    43.3619,
    -5.8494,
    ['Gijón', 'Avilés', 'Cangas de Onís'],
    'bodas en pazos, hoteles y celebraciones del norte con saxo elegante',
    'Ofrezco saxo para bodas en Oviedo y Asturias con un enfoque flexible para ceremonias, cócteles, cenas y fiestas con DJ.',
    'desplazamiento por Asturias y montaje en hoteles y fincas',
    'Boda en Asturias',
    3,
    ['saxofonista-para-bodas-en-santander', 'saxofonista-para-bodas-en-leon'],
  ],
  [
    'Palencia',
    'Palencia',
    'Castilla y León',
    42.0095,
    -4.528,
    ['Aguilar de Campoo', 'Venta de Baños', 'Carrión de los Condes'],
    'bodas en fincas y hoteles de Castilla con una música en directo cuidada',
    'Trabajo bodas en Palencia con saxo para parejas que quieren una experiencia elegante, fácil de coordinar y con repertorio adaptado a cada parte del día.',
    'servicio en Palencia, desplazamiento y necesidades técnicas',
    'Boda en Palencia',
    3,
    ['saxofonista-para-bodas-en-valladolid', 'saxofonista-para-bodas-en-leon'],
  ],
  [
    'Palma',
    'Illes Balears',
    'Illes Balears',
    39.5696,
    2.6502,
    ['Calvià', 'Llucmajor', 'Alcúdia'],
      'bodas de destino en Mallorca con saxo elegante para ceremonia, cóctel al atardecer y fiesta',
      'Ofrezco saxo para bodas en Palma y Mallorca para parejas que buscan una actuación premium en hoteles, villas, espacios junto al mar y fincas de la isla.',
      'bodas de destino en Mallorca, coordinación con organizadores y ritmo del evento',
    'Boda en Mallorca',
    1,
    ['saxofonista-para-bodas-en-barcelona', 'saxofonista-para-bodas-en-valencia'],
  ],
  [
    'Pamplona',
    'Navarra',
    'Comunidad Foral de Navarra',
    42.8125,
    -1.6458,
    ['Tudela', 'Estella-Lizarra', 'Noáin'],
    'bodas elegantes y celebraciones de gran formato con saxo en directo',
    'Trabajo bodas en Pamplona con una propuesta musical pensada para ceremonia, aperitivo, banquete y una fiesta final con mucho dinamismo.',
    'cobertura en Navarra y coordinación con espacios de boda',
    'Boda en Navarra',
    3,
    ['saxofonista-para-bodas-en-logrono', 'saxofonista-para-bodas-en-zaragoza'],
  ],
  [
    'Pontevedra',
    'Pontevedra',
    'Galicia',
    42.4338,
    -8.648,
    ['Vigo', 'Sanxenxo', 'Ponteareas'],
    'bodas gallegas frente al mar y en pazos con una actuación elegante',
    'Ofrezco saxo para bodas en Pontevedra con repertorio adaptable para ceremonias, cócteles, cenas y fiestas junto a DJ o equipo del lugar.',
    'desplazamiento por las Rías Baixas y coordinación con espacios',
    'Boda en Pontevedra',
    3,
    ['saxofonista-para-bodas-en-a-coruna', 'saxofonista-para-bodas-en-ourense'],
  ],
  [
    'Salamanca',
    'Salamanca',
    'Castilla y León',
    40.9701,
    -5.6635,
    ['Ciudad Rodrigo', 'Santa Marta de Tormes', 'Béjar'],
    'bodas en espacios históricos, fincas y hoteles con un directo distinguido',
    'Trabajo bodas en Salamanca con una propuesta de saxo que combina elegancia, flexibilidad y muy buena presencia en directo.',
    'desplazamiento a fincas de Salamanca y personalización musical',
    'Boda en Salamanca',
    3,
    ['saxofonista-para-bodas-en-valladolid', 'saxofonista-para-bodas-en-caceres'],
  ],
  [
    'Santander',
    'Cantabria',
    'Cantabria',
    43.4623,
    -3.8099,
    ['Somo', 'Torrelavega', 'Laredo'],
    'bodas del norte junto al mar y celebraciones elegantes con saxo',
    'Ofrezco saxo para bodas en Santander con una puesta en escena ideal para hoteles, fincas y celebraciones en la costa cántabra.',
    'bodas en Cantabria, desplazamiento y repertorio para cóctel y fiesta',
    'Boda en Cantabria',
    3,
    ['saxofonista-para-bodas-en-bilbao', 'saxofonista-para-bodas-en-oviedo'],
  ],
  [
    'Segovia',
    'Segovia',
    'Castilla y León',
    40.9481,
    -4.1184,
    ['La Granja de San Ildefonso', 'Sepúlveda', 'Cuéllar'],
    'bodas con encanto en castillos, fincas y hoteles con saxo en vivo',
    'Trabajo bodas en Segovia con un repertorio adaptable a ceremonias emotivas, cócteles elegantes y una fiesta final con más energía.',
    'logística en fincas y hoteles de boda de Segovia',
    'Boda en Segovia',
    3,
    ['saxofonista-para-bodas-en-madrid', 'saxofonista-para-bodas-en-valladolid'],
  ],
  [
    'Sevilla',
    'Sevilla',
    'Andalucía',
    37.3891,
    -5.9845,
    ['Dos Hermanas', 'Alcalá de Guadaíra', 'Carmona'],
    'bodas andaluzas, haciendas y celebraciones premium con saxo para cada bloque del día',
    'Ofrezco saxo para bodas en Sevilla con una actuación elegante y muy dinámica para ceremonia, cóctel, banquete y barra libre junto a DJ.',
      'haciendas de Sevilla, organizadores y montajes para bodas grandes',
    'Boda en Sevilla',
    1,
    ['saxofonista-para-bodas-en-malaga', 'saxofonista-para-bodas-en-cadiz', 'saxofonista-para-bodas-en-cordoba', 'saxofonista-para-bodas-en-huelva'],
  ],
  [
    'Soria',
    'Soria',
    'Castilla y León',
    41.7633,
    -2.4688,
    ['Almazán', 'El Burgo de Osma', 'San Esteban de Gormaz'],
    'bodas de interior con una ambientación elegante y flexible',
    'Llevo mi servicio de saxo para bodas a Soria con repertorios adaptados a celebraciones de fin de semana, hoteles y fincas.',
    'cobertura en Soria y reservas con antelación',
    'Boda en Soria',
    3,
    ['saxofonista-para-bodas-en-zaragoza', 'saxofonista-para-bodas-en-logrono'],
  ],
  [
    'Tarragona',
    'Tarragona',
    'Cataluña',
    41.1189,
    1.2445,
    ['Reus', 'Salou', 'Cambrils'],
    'bodas junto al Mediterráneo con saxo para cóctel, banquete y fiesta',
      'Trabajo bodas en Tarragona con una propuesta de saxo en directo ideal para hoteles, masías, espacios junto al mar y celebraciones de destino.',
    'bodas de costa en Tarragona y coordinación con DJs del lugar',
    'Boda en Tarragona',
    2,
    ['saxofonista-para-bodas-en-barcelona', 'saxofonista-para-bodas-en-castellon-de-la-plana'],
  ],
  [
    'Teruel',
    'Teruel',
    'Aragón',
    40.344,
    -1.1069,
    ['Alcañiz', 'Calamocha', 'Mora de Rubielos'],
    'bodas en enclaves singulares con saxo elegante y adaptable',
    'Ofrezco saxo para bodas en Teruel con formatos fáciles de integrar en el planning del día, desde ceremonia a fiesta.',
    'desplazamiento a masías, hoteles y fincas de Teruel',
    'Boda en Teruel',
    3,
    ['saxofonista-para-bodas-en-zaragoza', 'saxofonista-para-bodas-en-valencia'],
  ],
  [
    'Toledo',
    'Toledo',
    'Castilla-La Mancha',
    39.8628,
    -4.0273,
    ['Talavera de la Reina', 'Illescas', 'Consuegra'],
    'bodas con encanto histórico y celebraciones elegantes con saxo en directo',
    'Trabajo bodas en Toledo con un formato pensado para fincas, cigarrales, hoteles y espacios donde la música en directo debe sumar valor sin complicar la producción.',
    'cigarrales, fincas de Toledo y timings de boda',
    'Boda en Toledo',
    2,
    ['saxofonista-para-bodas-en-madrid', 'saxofonista-para-bodas-en-ciudad-real'],
  ],
  [
    'Valencia',
    'Valencia',
    'Comunidad Valenciana',
    39.4699,
    -0.3763,
    ['Paterna', 'Torrent', 'Sagunto'],
    'bodas mediterráneas, fincas exclusivas y celebraciones con saxo para cóctel y fiesta',
    'Ofrezco saxo para bodas en Valencia con una actuación cuidada para ceremonias, cócteles con ritmo, entradas al banquete y barras libres junto a DJ.',
    'bodas en Valencia ciudad, fincas cercanas y coordinación técnica',
    'Boda en Valencia',
    1,
    ['saxofonista-para-bodas-en-alicante', 'saxofonista-para-bodas-en-barcelona'],
  ],
  [
    'Valladolid',
    'Valladolid',
    'Castilla y León',
    41.6523,
    -4.7245,
    ['Tordesillas', 'Medina del Campo', 'Arroyo de la Encomienda'],
    'bodas elegantes en Castilla con saxo para ceremonia, cóctel y fiesta',
    'Trabajo bodas en Valladolid con una propuesta muy equilibrada entre elegancia, cercanía y un directo que funciona tanto en aperitivos como en la fiesta final.',
      'servicio en Valladolid, fincas cercanas y reserva con organizadores',
    'Boda en Valladolid',
    1,
    ['saxofonista-para-bodas-en-madrid', 'saxofonista-para-bodas-en-zaragoza'],
  ],
  [
    'Vitoria-Gasteiz',
    'Álava',
    'País Vasco',
    42.8467,
    -2.6726,
    ['Laguardia', 'Salvatierra', 'Miranda de Ebro'],
    'bodas elegantes en el País Vasco con saxo para cóctel y fiesta',
    'Ofrezco saxo para bodas en Vitoria-Gasteiz con una propuesta pensada para espacios elegantes, hoteles y celebraciones con mucho cuidado por el detalle.',
    'coordinación con espacios del País Vasco y repertorio adaptable',
    'Boda en Álava',
    2,
    ['saxofonista-para-bodas-en-bilbao', 'saxofonista-para-bodas-en-logrono'],
  ],
  [
    'Zamora',
    'Zamora',
    'Castilla y León',
    41.5035,
    -5.7468,
    ['Benavente', 'Toro', 'Puebla de Sanabria'],
    'bodas en entornos históricos y fincas con un directo de saxo versátil',
    'Trabajo bodas en Zamora con una música en directo que aporta elegancia en la ceremonia y energía en los momentos más festivos.',
    'cobertura en Zamora y pueblos cercanos con desplazamiento',
    'Boda en Zamora',
    3,
    ['saxofonista-para-bodas-en-valladolid', 'saxofonista-para-bodas-en-salamanca'],
  ],
  [
    'Zaragoza',
    'Zaragoza',
    'Aragón',
    41.6488,
    -0.8891,
    ['Utebo', 'Cuarte de Huerva', 'La Muela'],
    'bodas urbanas y de finca con saxo para cóctel, cena y fiesta final',
    'Ofrezco saxo para bodas en Zaragoza con un formato pensado para parejas que quieren elegancia durante el día y mucha energía en la fiesta final.',
    'espacios de boda en Zaragoza, repertorio y servicio técnico',
    'Boda en Zaragoza',
    1,
    ['saxofonista-para-bodas-en-madrid', 'saxofonista-para-bodas-en-valencia'],
  ],
];

const locationOverrides: Record<string, Partial<LocationEntry>> = {
  'saxofonista-para-bodas-en-granada': {
    serviceContext:
      'Granada combina bodas con mucha personalidad en cármenes, hoteles con vistas a la Alhambra y fincas de la Vega, además de celebraciones en la Costa Tropical y en la Sierra Nevada, donde el entorno y la ambientación tienen tanto peso como la música.',
    logisticsAngle:
      'En Granada suele ser importante coordinar el montaje con espacios de mucho carácter, como cármenes, patios y hoteles con terraza, y con la logística de bodas que se mueven entre la capital, la costa y la sierra.',
    musicAngle:
      'En Granada propongo acompañar con elegancia una ceremonia con mucha carga emocional y ganar energía en el cóctel y la fiesta, sobre todo en espacios con encanto donde la puesta en escena importa.',
    bookingAngle:
      'Para bodas en Granada ayuda mucho concretar si la celebración es en la capital, en la costa o en la sierra, el tipo de espacio y qué momentos queréis reforzar con el saxo.',
    venueStyle: 'cármenes, hoteles con vistas, fincas de la Vega y espacios de boda de Granada',
    proofHighlights: [
      'Propuesta pensada para bodas en Granada donde el entorno, la luz y la ambientación tienen tanto peso como la música.',
      'Cobertura habitual en Granada, Motril, Loja y Almuñécar.',
      'Buena adaptación a cármenes, hoteles con vistas y fincas donde el saxo acompaña ceremonia, cóctel y fiesta.',
    ],
    faqVariants: {
      price:
        'En Granada el presupuesto depende de si la boda es en la capital, la costa o la sierra, del tipo de espacio y de los bloques de actuación que queráis reforzar con saxo.',
      fit:
        'Sí. En Granada el saxo encaja muy bien en cármenes, hoteles con vistas y fincas con mucho carácter, donde se busca una ceremonia emotiva y una fiesta con energía.',
      travel:
        'Sí. Me desplazo a bodas en Granada capital y zonas cercanas como Motril, Loja y Almuñécar, adaptando desplazamiento, montaje y horarios a cada espacio.',
      timing:
        'En Granada conviene reservar con antelación, sobre todo si os casáis en septiembre, octubre o junio, cuando se celebran más bodas.',
      personalization:
        'Sí. El repertorio y la intensidad del directo se ajustan en Granada al tipo de espacio y al momento que queráis destacar, desde la ceremonia hasta la fiesta final.',
    },
    content: {
      trustPoints: [
        'Disponible para bodas en Granada capital, la Vega y la Costa Tropical, y en localidades como Loja, Guadix, Motril o Almuñécar.',
        'Más de 300 bodas y eventos de todos los tamaños, desde un salón con pocas mesas hasta una gran fiesta.',
        'Un carmen pide tocar bajito y un cortijo pide llenar el patio. Cambio de saxo íntimo a saxo de fiesta según el lugar y el momento.',
      ],
      bio: [
        'Domina el volumen tanto como las notas: sabe tocar al oído de una mesa, con jazz y baladas, y también ponerse delante de un DJ y mover a toda una sala.',
      ],
      venues: [],
      serviceDescription:
        'Hay parejas que se casan en un carmen, con la Alhambra de fondo y pocos invitados, y otras que llenan un cortijo de la Vega. No suenan igual, y no deben sonar igual. Benito toca cerca y con delicadeza en el primero, y abre el sonido en el segundo.',
      moments: [
        'Con la Alhambra detrás no hace falta adornar nada. Una melodía limpia, tocada a pocos pasos, y el silencio de quienes os quieren.',
        'Un patio andaluz, una fuente o unos lagos iluminados. Benito pasea con jazz suave, deja hablar y aparece justo cuando el grupo pide un poco más.',
        'La cena es un buen momento para sorprender: el saxo empieza a sonar desde el fondo y llega hasta la mesa de los novios. Después, un par de canciones para brindar de pie.',
        'En un cortijo caben horas de barra libre, con house y saxo en directo. En un carmen, más recogido, la fiesta se vive a un palmo: menos volumen y la misma intensidad.',
      ],
      extrasIntro:
        'Un carmen recogido y un cortijo lleno piden dos maneras de tocar. La clave está en acertar con el tono: íntimo cuando manda la vista y festivo cuando manda la pista.',
      extras: [
        'Repertorio de jazz y baladas para espacios íntimos, y de house para los cortijos.',
        'Coordinación previa con el carmen, el hotel o la finca, porque algunos llevan la música en exclusiva y Benito lo habla con ellos desde el principio.',
        'Equipo de sonido de hasta 2400W incluido en el precio, que también sabe sonar a volumen bajo donde hay que cuidarlo.',
        'Formato según la época: en junio se pasa de 31 grados de día a menos de 14 de noche; el cóctel luce fuera y el baile agradece un salón.',
      ],
      answerBlockIntro:
        'No todas las bodas necesitan más volumen. Algunas necesitan a alguien que sepa cuándo susurrar y cuándo encender la pista.',
      offer:
        'Saxo para una boda pequeña y cuidada o para una celebración grande, con el tiempo que necesitéis. Lleva su equipo a la capital y a la Vega, a Loja y Guadix, a 54 km, y a la costa, con Motril a 68 y Almuñécar a 79.',
      transform:
        'Granada pone un escenario que todos quieren mirar. Benito hace que, además, lo sientan: primero toca para acompañar esa vista y después se da la vuelta, busca a los invitados con la mirada y los invita a moverse. La foto se queda bonita, y el recuerdo, vivo.',
      testimonialsTitle: 'Opiniones de parejas y clientes',
      testimonialsDescription:
        'Lo que recuerdan de su saxo las parejas y los clientes que lo han contratado.',
      testimonials: [],
      addGeneralTestimonials: true,
      repertoire: {
        intro:
          'El repertorio se elige con vosotros. Esta idea va de lo íntimo a lo grande, como un carmen y un cortijo en la misma noche.',
        moments: [
          {
            title: 'Ceremonia',
            description: 'Piezas que piden silencio, como Hallelujah o Ave María.',
          },
          {
            title: 'Cóctel en el patio',
            description: 'Jazz de luz baja, como All the Things You Are o Almost Blue.',
          },
          {
            title: 'Fiesta',
            description:
              'Temas que crecen hasta el estribillo, como Destination Calabria o Viva la Vida.',
          },
        ],
        closing:
          '¿Buscáis algo más personal? Os envío todas las canciones y lo hablamos.',
      },
      videos: [
        {
          id: 'DfFzMcPtOeK',
          title: 'Salida de los novios con saxo',
          description: 'Un saxo, dos novios y el aplauso de todos a la salida.',
        },
        {
          id: 'cxNwwvrbJI8',
          title: 'Entrada a banquete con We Found Love',
          description: 'La entrada que pone a todos de pie antes del primer plato.',
        },
        {
          id: 'YO1pAy9YYA4',
          title: 'Servilletas al aire en el banquete',
          description: 'Cuando las servilletas vuelan, la cena ya es fiesta.',
        },
      ],
    },
  },
  'saxofonista-para-bodas-en-cordoba': {
    serviceContext:
      'Córdoba concentra bodas en patios con mucho carácter, haciendas, cortijos y espacios históricos donde la ceremonia, el cóctel y la fiesta necesitan una progresión musical muy bien pensada para no romper la atmósfera del lugar.',
    logisticsAngle:
      'En Córdoba suele ser clave la coordinación con patios y espacios históricos, donde el montaje y el sonido tienen que integrarse sin restar protagonismo a la arquitectura del lugar.',
    musicAngle:
      'En Córdoba propongo un directo elegante para ceremonia y cóctel en patios y haciendas, con un tramo final más potente para banquete o barra libre.',
    bookingAngle:
      'Para bodas en Córdoba ayuda concretar el tipo de espacio, patio, hacienda o cortijo, la fecha y qué momentos del día queréis reforzar con el saxo.',
    venueStyle: 'patios, haciendas, cortijos y espacios históricos de Córdoba',
    proofHighlights: [
      'Formato pensado para bodas en Córdoba donde la ceremonia, el cóctel y la fiesta necesitan una progresión musical muy cuidada.',
      'Cobertura habitual en Córdoba, Lucena, Puente Genil y Priego de Córdoba.',
      'Buena adaptación a patios, haciendas y cortijos donde el directo debe integrarse con espacios de mucho carácter.',
    ],
    faqVariants: {
      price:
        'En Córdoba el presupuesto depende del tipo de espacio, patio, hacienda o cortijo, la fecha y los bloques de actuación que queráis para ceremonia, cóctel, banquete o fiesta.',
      fit:
        'Sí. En Córdoba el saxo encaja muy bien en patios y haciendas con mucho carácter, donde se busca una ceremonia elegante y una fiesta final con energía.',
      travel:
        'Sí. Me desplazo a bodas en Córdoba capital y zonas cercanas como Lucena, Puente Genil y Priego de Córdoba, coordinando montaje y horarios con cada espacio.',
      timing:
        'En Córdoba conviene consultar disponibilidad con tiempo, sobre todo en primavera y otoño, cuando patios y haciendas tienen más demanda de bodas.',
      personalization:
        'Sí. El repertorio se ajusta en Córdoba al tipo de espacio y al momento del día que queráis destacar, desde la ceremonia hasta la barra libre.',
    },
    content: {
      trustPoints: [
        'Disponible para bodas en Córdoba capital, la campiña y la sierra, con Montilla, Lucena, Priego, Palma del Río o Pozoblanco.',
        'Más de 300 bodas y eventos a mis espaldas, con repertorio para una iglesia, para un patio y para una pista llena.',
        'Un patio tiene su propia acústica: la piedra devuelve cada nota. Mido el volumen para que el saxo envuelva y no moleste.',
      ],
      bio: [
        'Formado en el conservatorio y curtido en la fiesta, sabe hacer sonar una melodía clásica en una iglesia y, unas horas después, un estribillo pop en medio de la pista. En los dos sitios toca con la misma entrega.',
      ],
      venues: [],
      serviceDescription:
        'En Córdoba el patio manda. En una bodega de Montilla, el cóctel puede ser junto a la fuente, la comida bajo los arcos y el baile en el patio de atrás. Benito da a cada uno su sonido, y el saxo es el hilo que los une.',
      moments: [
        'Una de cada tres bodas de la provincia no es civil. En la iglesia, el saxo suena sereno y con respeto; en el jardín de una hacienda, se permite ser un poco más dulce.',
        'Agua que corre, una copa de Montilla y jamón al corte. Benito toca boleros a media voz y se arrima a quien los tararea.',
        'Aquí se junta mucha gente: las haciendas pasan de 150 invitados de media. El saxo os abre paso entre las mesas y consigue que las del fondo también se levanten.',
        'La barra libre en una hacienda puede ser larga, y el saxo la acompaña sin repetirse: pop en español, dance y peticiones, siempre de acuerdo con el DJ.',
      ],
      extrasIntro:
        'Una boda de patios va cambiando de rincón y de ambiente. El saxo baja la voz junto a la fuente y la sube en una gran hacienda, sin perder nunca la melodía.',
      extras: [
        'Repertorio con piezas para la iglesia, boleros para el patio, y pop y dance para la barra libre.',
        'Coordinación previa con la hacienda, la bodega o el hotel, y con la parroquia si os casáis por la iglesia, para que cada pieza encaje.',
        'Equipo de sonido de hasta 2400W incluido en el precio, con volumen para una gran hacienda y delicadeza para un patio.',
        'Formato según la época: en octubre, con 25 grados de máxima media, el patio está en su mejor momento; en junio el sol aprieta y el saxo busca la sombra de los arcos.',
      ],
      answerBlockIntro:
        'Un patio lleno de amigos, una fuente y un saxo que empieza bajito. Hay fiestas que comienzan justo así.',
      offer:
        'Música para la iglesia o la ceremonia civil, el cóctel, el banquete y la fiesta, juntos o por separado. Se desplaza con su equipo a Montilla, a 47 km de la capital; a Palma del Río, a 68; a Lucena, a 73, y a Priego, a 96.',
      transform:
        'En una boda de muchas mesas siempre hay grupos que no se conocen. Benito pasea de unos a otros, toca un bolero que saben los abuelos y luego un tema que gritan los primos. De patio en patio, la gente se va mezclando, y al final baila una sola familia.',
      testimonialsTitle: 'Opiniones de parejas y clientes',
      testimonialsDescription:
        'Lo que dicen de él parejas, familias y amigos que ya lo han visto tocar.',
      testimonials: [],
      addGeneralTestimonials: true,
      repertoire: {
        intro:
          'Cada pareja elige lo suyo. Para una boda de patio, con boleros y mucho cante entre amigos, os sugiero empezar así.',
        moments: [
          {
            title: 'Iglesia o jardín',
            description: 'Música que emociona sin palabras, como Ave María o La Vita è Bella.',
          },
          {
            title: 'Patio',
            description: 'Boleros de siempre, como Es la historia de un amor o Sabor a Mí.',
          },
          {
            title: 'Barra libre',
            description: 'Estribillos para cantar a gritos, como El fin del mundo o Stereo Love.',
          },
        ],
        closing:
          'El repertorio es mucho más largo. Pedídmelo por WhatsApp y lo veis en casa.',
      },
      videos: [
        {
          id: 'YO1pAy9YYA4',
          title: 'Servilletas al aire en el banquete',
          description: 'Todo el salón de pie y las servilletas dando vueltas.',
        },
        {
          id: 'OgdHranFOTE',
          title: 'Si antes te hubiera conocido',
          description: 'Un tema de Karol G que saca a bailar a varias generaciones.',
        },
        {
          id: 'DXUuknxMexA',
          title: 'La fiesta no para',
          description: 'Más saxo, más pista y ninguna prisa por irse.',
        },
      ],
    },
  },
  'saxofonista-para-bodas-en-cadiz': {
    serviceContext:
      'Cádiz reúne bodas junto al mar, en bodegas y fincas de la campiña, con celebraciones que combinan una ceremonia elegante, un cóctel con mucho ambiente y una fiesta final muy animada, típica de las bodas andaluzas de costa.',
    logisticsAngle:
      'En Cádiz suele ser importante coordinar montajes en exterior, junto al mar o en bodegas, adaptando sonido y horarios a la brisa, la luz y el ritmo real de cada celebración.',
    musicAngle:
      'En Cádiz propongo arrancar elegante en ceremonia y cóctel junto al mar y terminar con mucha energía en banquete, barra libre o Saxo + DJ.',
    bookingAngle:
      'Para bodas en Cádiz ayuda concretar si la celebración es junto al mar, en bodega o en finca, y qué peso queréis dar al saxo en cada bloque del día.',
    venueStyle: 'espacios junto al mar, bodegas, fincas y hoteles de la costa gaditana',
    proofHighlights: [
      'Propuesta adaptada a bodas junto al mar y celebraciones andaluzas en Cádiz.',
      'Cobertura habitual en Cádiz, Jerez de la Frontera, El Puerto de Santa María y Chiclana de la Frontera.',
      'Buena integración con bodegas, fincas y espacios de costa donde el saxo acompaña cóctel y fiesta.',
    ],
    faqVariants: {
      price:
        'En Cádiz el presupuesto depende de si la boda es junto al mar, en bodega o en finca y de los bloques de actuación que queráis.',
      fit:
        'Sí. En Cádiz el saxo encaja muy bien en bodas junto al mar, bodegas y fincas, donde se busca elegancia en ceremonia y cóctel y mucha energía en la fiesta.',
      travel:
        'Sí. Me desplazo a bodas en Cádiz capital y zonas cercanas como Jerez de la Frontera, El Puerto de Santa María y Chiclana de la Frontera, coordinando montaje y horarios con cada espacio.',
      timing:
        'En Cádiz conviene reservar con antelación, especialmente para septiembre, octubre y junio, los meses con más bodas en la provincia.',
      personalization:
        'Sí. El repertorio y la intensidad del directo se adaptan en Cádiz al tipo de espacio y al ambiente que queráis crear, desde la ceremonia hasta la barra libre.',
    },
    content: {
      trustPoints: [
        'Disponible para bodas en Cádiz capital, Jerez de la Frontera, Chiclana, Vejer y el resto de la provincia, hasta Tarifa y Sotogrande.',
        'En la provincia he tocado en El Coto Campamento, en San Roque, además de otros eventos por toda España, siempre muy cerca de la gente.',
        'Una bodega guarda el sonido y una playa lo deja escapar. Ajusto el equipo a cada sitio para que el saxo se oiga igual de cálido en los dos.',
      ],
      bio: [
        'En la provincia de Cádiz ha tocado en El Coto Campamento, una finca de estilo colonial en San Roque, además de otros eventos por toda España. Su saxo pasa del bolero al house sin cambiar de músico: puede tocar solo con bases, compartir cabina con un DJ o encender los leds cuando la fiesta lo pide.',
      ],
      venues: [
        'El Coto Campamento, San Roque',
      ],
      serviceDescription:
        'En Cádiz se puede brindar entre botas de vino en Jerez o bajo los pinos, con el mar delante, en Chiclana. Las bodas en bodega reúnen a unos 166 invitados de media. El saxo une ese primer brindis con el último baile, sin perder la elegancia por el camino.',
      moments: [
        'Un patio de bodega, un jardín o la arena. El saxo canta la melodía despacio, y el lugar hace el resto.',
        'Una copa de fino, algo para picar y conversación. Benito toca boleros y son entre los corros, y contesta con el saxo a quien se arranca a cantar.',
        'En una nave de bodega o en un salón con vistas, la entrada de los novios pide un tema con ritmo. Luego el saxo se cuela entre las mesas y levanta a la primera que le siga.',
        'Hay espacios de playa con la barra libre y la recena ya en el menú. El saxo acompaña al DJ con latino y pop bailable, y vuelve con fuerza después del último bocado.',
      ],
      extrasIntro:
        'Casarse entre botas de vino y casarse frente al mar son dos planes muy distintos. En los dos hay un brindis que alargar y una pista que llenar, y ahí entra el saxo.',
      extras: [
        'Repertorio de boleros y son para el vino, y de latino y pop para la pista.',
        'Coordinación previa con la bodega, el cortijo o el espacio de playa, y con el DJ, para que la música encaje de principio a fin.',
        'Equipo de sonido de hasta 2400W incluido en el precio, preparado para naves de techos altos y para espacios frente al mar.',
        'Formato según la época: en julio la máxima media no llega a 28 grados y se puede tocar fuera; en octubre, con más días de lluvia, la bodega es un gran refugio.',
      ],
      answerBlockIntro:
        'El vino y el mar ya ponen el ambiente. Benito pone la voz que lo recorre todo: la del saxo.',
      offer:
        'Directo para la ceremonia, el cóctel, la entrada al banquete o la fiesta, por separado o seguidos. Se desplaza con todo su equipo a Chiclana, a 25 km de la capital; a Jerez, a 32; a Vejer, a 56, y al Campo de Gibraltar, con San Roque a unos 116.',
      transform:
        'Las bodas de más de cien personas empiezan en corrillos: la familia por un lado, los amigos por otro. Benito va de uno a otro con el saxo, recoge las palmas de cada grupo y las junta, hasta que el brindis de la bodega o de la playa se convierte en un solo coro.',
      testimonialsTitle: 'Opiniones de parejas y clientes',
      testimonialsDescription: 'Parejas y anfitriones cuentan cómo vivieron el directo de Benito.',
      testimonials: [],
      addGeneralTestimonials: true,
      repertoire: {
        intro:
          'Vosotros mandáis en la música. Si os casáis entre botas de vino o frente al Atlántico, podéis empezar por aquí.',
        moments: [
          {
            title: 'Ceremonia',
            description: 'Romanticismo sin prisa, como La vie en rose o The Moment.',
          },
          {
            title: 'Brindis',
            description: 'Boleros con mucho sabor, como Dos Gardenias o Toda una vida.',
          },
          {
            title: 'Baile',
            description: 'Ritmo para soltarse, como Baila Conmigo o On the Floor.',
          },
        ],
        closing: 'Hay muchas más. Escribidme y os mando la lista entera.',
      },
      videos: [
        {
          id: 'DfFzMcPtOeK',
          title: 'Salida de los novios con saxo',
          description: 'Los novios salen y el saxo celebra con ellos.',
        },
        {
          id: 'xc1HRWgJVI4',
          title: 'Será porque te amo, remix',
          description: 'Una canción que todos se saben, llevada a la fiesta.',
        },
        {
          id: 'DXUuknxMexA',
          title: 'La fiesta no para',
          description: 'La pista llena y el saxo en el centro.',
        },
      ],
    },
  },
  'saxofonista-para-bodas-en-albacete': {
    serviceContext:
      'Albacete reúne bodas en fincas, hoteles y salones, tanto en la capital como en pueblos de la provincia como La Roda, Almansa o Hellín.',
    logisticsAngle:
      'En Albacete suele ser importante coordinar el montaje con salones y fincas de interior, con distancias amplias entre capital y pueblos.',
    musicAngle:
      'En Albacete propongo dar elegancia a la ceremonia y al cóctel y subir de intensidad con la entrada al banquete y la fiesta, en solitario o junto a DJ.',
    bookingAngle:
      'Para bodas en Albacete ayuda concretar si la celebración es en la capital o en un pueblo de la provincia, el tipo de espacio y qué momentos queréis reforzar con el saxo.',
    venueStyle: 'salones, haciendas y fincas de Albacete y su provincia',
    proofHighlights: [
      'Propuesta pensada para bodas en Albacete con cóctel largo, banquete y una fiesta final con mucha pista.',
      'Cobertura habitual en Albacete, La Roda, Almansa y Hellín.',
      'Buena adaptación a salones, haciendas y fincas donde el saxo acompaña ceremonia, cóctel y barra libre, también junto a DJ.',
    ],
    faqVariants: {
      price:
        'En Albacete el presupuesto depende de si la boda es en la capital o en la provincia, del tipo de espacio y de los bloques de actuación que queráis con saxo.',
      fit:
        'Sí. En Albacete el saxo encaja muy bien en salones, haciendas y fincas, donde se busca una ceremonia elegante, un cóctel con ritmo y una fiesta final con energía.',
      travel:
        'Sí. Me desplazo a bodas en Albacete capital y zonas cercanas como La Roda, Almansa y Hellín, coordinando desplazamiento, montaje y horarios con cada espacio.',
      timing:
        'En Albacete conviene consultar disponibilidad con tiempo, sobre todo para mayo, junio, septiembre y octubre, que son meses con muchas bodas.',
      personalization:
        'Sí. El repertorio y la intensidad del directo se ajustan en Albacete al tipo de espacio y al momento que queráis destacar, desde la ceremonia hasta la barra libre.',
    },
    content: {
      trustPoints: [
        'Disponible para bodas en Albacete y zonas cercanas como La Roda, Almansa y Hellín.',
        'He tocado en diferentes fiestas y presentaciones en la provincia de Albacete y sumo más de 300 bodas y eventos en toda mi trayectoria.',
        'Siempre cuento con un plan B. En Albacete, junio y septiembre traen unos tres días de tormenta al mes: acuerdo antes con la finca dónde seguiría tocando a cubierto.',
      ],
      bio: [
        'En la provincia de Albacete ha tocado en innumerables fiestas y presentaciones en directo.',
        'En Albacete ha actuado en la feria junto con la orquesta Zona Azul y en las verbenas de diferentes pueblos, como Aguas Nuevas, Pétrola, Madrigueras, Letur, Yeste y Nerpio. También ha actuado en diferentes eventos privados y presentaciones privadas, como músico solista.',
      ],
      venues: [],
      serviceDescription:
        'En muchas fincas de Albacete la boda se vive entera en el mismo sitio: ceremonia en el jardín, cóctel en el patio, banquete, recena y barra libre, con unos 160 invitados de media. El saxo da a cada parte lo que pide: emoción al empezar, ambiente en los corros del cóctel y una pista llena al final.',
      moments: [
        'Muchas son civiles y en la propia finca. El saxo emociona en la entrada y los votos, y en la salida ya sube el ánimo, porque el cóctel empieza a unos pasos.',
        'Se come de pie y en corros, entre el cortador de jamón, los quesos y las croquetas. Benito va de grupo en grupo con temas que todos conocen, hasta que alguno acaba en baile.',
        'Cocina manchega, vino de la tierra y más de cien personas en el salón. La entrada con saxo las pone en pie, y el show las lleva cantando hasta la barra libre.',
        'En muchas fincas el menú incluye barra libre y recena, así que la fiesta va para largo. Saxo y DJ se reparten la noche con house, pop y latino, y un guiño de verbena si lo pedís.',
      ],
      extrasIntro:
        'Una boda de finca manchega reúne a mucha gente en un mismo lugar, del jardín a la pista. El saxo acompaña el día entero sin salir de allí, y la fiesta va siempre a más.',
      extras: [
        'Repertorio que empieza suave en las horas de calor y sube a house, pop y latino cuando llega la noche.',
        'Coordinación previa con la finca, el DJ y la organización, sea en un salón de la capital o en la Sierra del Segura, a unos 100 km.',
        'Equipo de sonido de hasta 2400W incluido en el precio, también para pinares y patios con cientos de invitados.',
        'Formato según la época: en junio, más música al aire libre; en octubre, más peso dentro del salón.',
      ],
      answerBlockIntro:
        'Una boda de finca, con buena mesa y muchos invitados, necesita a alguien que toque para todos. Así trabaja Benito en Albacete.',
      offer:
        'De la capital a La Roda hay unos 40 km; a Almansa, unos 75, y a Elche de la Sierra, unos 100. Benito lleva su propio equipo de sonido y prepara una hoja de ruta con accesos, montaje y horarios, para no depender de lo que tenga cada espacio.',
      transform:
        'En la feria y en las verbenas de la provincia ha tocado para gente de todas las edades, y eso es lo que pide una boda de finca: que bailen abuelos, primos y amigos. Benito se mete entre los invitados, ve qué canción funciona y sube la energía poco a poco. Cuando la noche refresca, ya están todos en la pista.',
      testimonialsTitle: 'Opiniones de parejas y clientes',
      testimonialsDescription: 'Reseñas reales de bodas, fiestas y eventos.',
      testimonials: [],
      addGeneralTestimonials: true,
      repertoire: {
        intro:
          'Las canciones las elegís vosotros. Esto es solo una sugerencia para una boda de finca en Albacete, con familia, amigos y ganas de pista.',
        moments: [
          {
            title: 'Ceremonia en el jardín',
            description:
              'Algo emotivo que todos reconozcan, como A Thousand Years o La Vita è Bella.',
          },
          {
            title: 'Cóctel en el patio',
            description:
              'Ritmo para charlar entre jamón y queso y acabar bailando, como Just the Two of Us o Calm Down.',
          },
          {
            title: 'Banquete y barra libre',
            description:
              'Canciones que juntan a varias generaciones, como Será porque te amo, Paquito el Chocolatero o Si antes te hubiera conocido, y más ritmo cuando refresca la noche.',
          },
        ],
        closing:
          '¿Queréis el repertorio completo o una canción concreta? Escribidme y lo vemos juntos.',
      },
      videos: [
        {
          id: 'Ddl7Zv5NK-K',
          title: 'Conga del cóctel al banquete',
          description:
            'Del cóctel al banquete en conga, con Paquito el Chocolatero en directo: una forma de llevar a todos del jardín al salón cuando refresca.',
        },
        {
          id: 'cxNwwvrbJI8',
          title: 'Entrada a banquete con We Found Love',
          description: 'La entrada al banquete de una boda con We Found Love en directo.',
        },
        {
          id: '0Jxvc0mYRXI',
          title: 'Show de saxo en la barra libre',
          description:
            'Show de saxo en la barra libre, para que la fiesta siga hasta la recena.',
        },
      ],
    },
  },
  'saxofonista-para-bodas-en-jaen': {
    serviceContext:
      'Jaén combina bodas en haciendas y cortijos entre olivares, celebraciones en la Jaén monumental y en las ciudades renacentistas de Úbeda y Baeza, donde el entorno pide una música elegante que se integre con la arquitectura y el paisaje.',
    logisticsAngle:
      'En Jaén suele ser clave coordinar el montaje con haciendas, cortijos y espacios históricos, con accesos que pueden ser largos y con ceremonias y cócteles al aire libre donde el sonido debe adaptarse al entorno.',
    musicAngle:
      'En Jaén funciona muy bien una propuesta elegante para ceremonia y cóctel entre olivares o en espacios monumentales, con un tramo final más potente para banquete, barra libre o Saxo + DJ.',
    bookingAngle:
      'Para bodas en Jaén ayuda concretar si la celebración es en la capital, en Úbeda y Baeza o en una hacienda del campo, además del tipo de espacio y los momentos que queréis reforzar con saxo.',
    venueStyle: 'haciendas, cortijos, espacios monumentales y hoteles de Jaén, Úbeda y Baeza',
    proofHighlights: [
      'Propuesta pensada para bodas en Jaén donde el paisaje de olivar y el patrimonio marcan el ambiente.',
      'Cobertura habitual en Jaén, Úbeda, Baeza y Linares.',
      'Buena adaptación a haciendas, cortijos y espacios históricos donde el saxo acompaña ceremonia, cóctel y fiesta.',
    ],
    faqVariants: {
      price:
        'En Jaén el presupuesto depende de si la boda es en la capital, en Úbeda y Baeza o en el campo y de los bloques de actuación que queráis con saxo.',
      fit:
        'Sí. En Jaén el saxo encaja muy bien en haciendas, cortijos y espacios históricos, donde se busca una ceremonia elegante y una fiesta final con energía.',
      travel:
        'Sí. Trabajo bodas en Jaén capital y zonas cercanas como Úbeda, Baeza y Linares, coordinando desplazamiento, montaje y horarios con cada espacio.',
      timing:
        'En Jaén conviene reservar con antelación, especialmente en primavera y otoño, cuando haciendas y espacios con encanto reciben más bodas.',
      personalization:
        'Sí. El repertorio y la intensidad del directo se ajustan en Jaén al tipo de espacio y al ambiente que queráis crear, desde la ceremonia hasta la barra libre.',
    },
    content: {
      trustPoints: [
        'Disponible para bodas en Jaén capital, Úbeda, Baeza, Linares, Andújar y el resto de la provincia, hasta la sierra de Cazorla.',
        'En la provincia he tocado en una boda en Andújar, además de otros eventos por toda España, desde una ceremonia en silencio hasta una pista llena.',
        'Aquí las bodas son grandes. Llevo micrófono inalámbrico para llegar con el saxo a la primera mesa y también a la última.',
      ],
      bio: [
        'En la provincia de Jaén ha tocado en una boda en Andújar, además de otros eventos por toda España. Tiene el título profesional del Conservatorio de Lorca y muchas horas de verbena, y se le nota en las dos cosas: en cómo cuida una melodía en la iglesia y en cómo se gana a una pista grande.',
      ],
      venues: [],
      serviceDescription:
        'En Jaén todavía se dan muchos síes en la iglesia, y después la fiesta se hace a lo grande, con unos 180 invitados de media en las fincas. Un palacio en Úbeda, una hacienda en Linares o un gran salón en la capital: el saxo empieza con emoción y termina con todo el mundo de pie.',
      moments: [
        'Cuatro de cada diez bodas no son civiles, así que la iglesia tiene mucho peso. En el templo, el saxo sostiene el silencio; en un patio de columnas, lo llena de luz.',
        'Un quiosco entre pinos, un jardín botánico o el patio de un palacio. Benito toca jazz y boleros, y va soltando el ritmo a medida que se vacían las copas.',
        'Entrar en un salón de cientos de personas impone, y con un saxo delante se disfruta. Benito os lleva hasta la mesa y arranca el primer aplauso de todas las demás.',
        'Con tanta gente, la fiesta tiene fuerza desde el principio. Benito toca sobre la música del DJ, con dance y reguetón, y se guarda un tema fuerte para después de la recena.',
      ],
      extrasIntro:
        'Iglesia, un banquete grande y una pista con varias generaciones: así son muchas bodas de Jaén. El saxo emociona en el templo y después llega hasta la última mesa.',
      extras: [
        'Repertorio para tres ambientes: la iglesia, el patio y una pista muy grande.',
        'Coordinación previa con la parroquia, el espacio y el DJ, para que el saxo suene donde mejor luce.',
        'Equipo de sonido de hasta 2400W incluido en el precio, con fuerza de sobra para bodas de varios cientos de invitados.',
        'Formato según la época: septiembre y octubre son los meses con más bodas y dejan tocar en el jardín; en julio, con más de 33 grados de máxima media, el saxo se luce en un salón fresco.',
      ],
      answerBlockIntro:
        'Animar a veinte amigos es sencillo. Poner de acuerdo a dos familias enteras pide oficio, y ahí el saxo de Benito juega con ventaja.',
      offer:
        'Saxo para la iglesia, el cóctel, la entrada al salón y la barra libre, por momentos sueltos o la boda completa. Viaja con su equipo a Andújar, a 43 km de la capital; a Linares, a 46; a Baeza, a 48; a Úbeda, a 58, y a Cazorla, a 100.',
      transform:
        'Las bodas grandes tienen un reto: que nadie se sienta lejos. Benito lo resuelve caminando. Baja a las mesas, toca al lado de la abuela, se cruza con los amigos del pueblo y sube el ritmo poco a poco, hasta que cientos de personas cantan lo mismo a la vez.',
      testimonialsTitle: 'Opiniones de parejas y clientes',
      testimonialsDescription:
        'Opiniones de bodas y fiestas en las que el saxo de Benito fue uno más de la familia.',
      testimonials: [],
      addGeneralTestimonials: true,
      repertoire: {
        intro:
          'Decidís vosotros, y yo os ayudo si hay dudas. Para una boda con iglesia, palacio y fiesta grande, encajaría algo así.',
        moments: [
          {
            title: 'Iglesia',
            description: 'Solemnidad y emoción, como Hallelujah o For the Love of a Princess.',
          },
          {
            title: 'Cóctel',
            description:
              'Clásicos que gustan a todas las edades, como Autumn Leaves o Bésame Mucho.',
          },
          {
            title: 'Pista grande',
            description: 'Himnos para saltar juntos, como Wake Me Up o Pepas.',
          },
        ],
        closing: '¿Queréis ver el resto? Mandadme un mensaje y os lo enseño.',
      },
      videos: [
        {
          id: 'Ddl7Zv5NK-K',
          title: 'Conga del cóctel al banquete',
          description: 'Una fila larguísima, Paquito el Chocolatero y el saxo en cabeza.',
        },
        {
          id: 'YO1pAy9YYA4',
          title: 'Servilletas al aire en el banquete',
          description: 'Un salón entero moviendo las servilletas al ritmo del saxo.',
        },
        {
          id: '0Jxvc0mYRXI',
          title: 'Show de saxo en la barra libre',
          description: 'Los novios querían espectáculo y lo tuvieron.',
        },
      ],
    },
  },
  'saxofonista-para-bodas-en-huelva': {
    serviceContext:
      'Huelva reúne bodas junto al mar en la costa onubense, celebraciones en fincas y hoteles cerca de Punta Umbría, Lepe o El Rompido y bodas en la sierra, con un ambiente andaluz muy festivo donde la ceremonia elegante da paso a una fiesta larga.',
    logisticsAngle:
      'En Huelva suele ser importante coordinar montajes en exterior cerca de la costa, adaptando sonido y horarios a la brisa, la luz del atardecer y el ritmo real de cada celebración.',
    musicAngle:
      'En Huelva propongo arrancar elegante en ceremonia y cóctel al aire libre y ganar energía en banquete, barra libre o Saxo + DJ.',
    bookingAngle:
      'Para bodas en Huelva ayuda concretar si la celebración es en la costa, en una finca o en la sierra, además de la fecha y los momentos que queréis reforzar con saxo.',
    venueStyle: 'espacios junto al mar, fincas, hoteles y salones de la costa onubense y la provincia de Huelva',
    proofHighlights: [
      'Propuesta adaptada a bodas costeras y celebraciones andaluzas en Huelva.',
      'Cobertura habitual en Huelva, Punta Umbría, Lepe y El Rompido.',
      'Buena integración con fincas, hoteles y espacios de costa donde el saxo acompaña cóctel y fiesta.',
    ],
    faqVariants: {
      price:
        'En Huelva el presupuesto depende de si la boda es en la costa, en una finca o en la sierra y de los bloques de actuación que queráis con saxo.',
      fit:
        'Sí. En Huelva el saxo encaja muy bien en bodas junto al mar, fincas y hoteles, donde se busca elegancia en la ceremonia y mucha energía en la fiesta.',
      travel:
        'Sí. Me desplazo a bodas en Huelva capital y zonas cercanas como Punta Umbría, Lepe y El Rompido, coordinando desplazamiento, montaje y horarios con cada espacio.',
      timing:
        'En Huelva conviene reservar con antelación, sobre todo para septiembre, el mes con más bodas, y también para octubre y junio.',
      personalization:
        'Sí. El repertorio y la intensidad del directo se ajustan en Huelva al tipo de espacio y al ambiente que queráis crear, desde la ceremonia hasta la barra libre.',
    },
    content: {
      trustPoints: [
        'Disponible para bodas en Huelva capital, la costa, el Condado y la Sierra de Aracena, de Ayamonte y Punta Umbría a Alájar.',
        'Más de 300 bodas y eventos en directo, con un formato que cabe en una casa de la sierra y crece hasta una gran hacienda.',
        'En una boda tipo cóctel nadie tiene sitio fijo, y yo tampoco. Toco sin cables y voy con el saxo donde está la gente.',
      ],
      bio: [
        'Es un músico de cercanía: prefiere la arena o el patio a la tarima. Toca son, latino y pop con saxo en directo, solo o al lado de un DJ, y si alguien pide un tema en mitad del baile, busca la manera.',
      ],
      venues: [],
      serviceDescription:
        'En la misma provincia caben una carpa junto a la playa de El Rompido y una finca en plena Sierra de Aracena donde los invitados se quedan a dormir. La primera pide ritmo y pies descalzos; la segunda, una noche entre amigos. Benito adapta el saxo a las dos.',
      moments: [
        'Con la arena de pasillo o con la sierra detrás, el saxo entra suave y se queda en el aire. Sin artificios, como una buena promesa.',
        'Jamón, gambas y todo el mundo de pie. Benito toca son y latino suave, va de corro en corro y hace que el cóctel sea ya media fiesta.',
        'En una hacienda del interior o en un patio de la capital, el saxo anuncia vuestra entrada y se queda un rato más, para que el brindis se haga bailando.',
        'Latino, reguetón y pop con saxo en vivo y los pies en la pista. En la playa suena a verano; en la sierra, a una noche larga con los tuyos.',
      ],
      extrasIntro:
        'En la arena o en la sierra, apetece estar de pie, con una copa y cerca de los demás. El saxo se mueve igual que los invitados, y por eso el baile empieza casi sin avisar.',
      extras: [
        'Repertorio de son y latino para el cóctel, y de reguetón y pop para la barra libre.',
        'Coordinación previa con el chiringuito, la hacienda o la casa rural, y con el DJ, para que la fiesta crezca sin cortes.',
        'Equipo de sonido de hasta 2400W incluido en el precio, listo para una carpa en la playa y para un salón de hacienda.',
        'Formato según la época: en junio apenas llueve un día y el saxo vive al aire libre; en otoño, la sierra invita a tocar más recogido.',
      ],
      answerBlockIntro:
        'Hay bodas que se miran y bodas que se viven descalzos. Benito toca para las segundas.',
      offer:
        'Ceremonia, cóctel, banquete o fiesta: elegid una parte o dejad que el saxo os acompañe en todas. Benito va con su equipo a Punta Umbría, a 20 km de Huelva; a El Rompido, a 23; a Ayamonte, a 51, y a Aracena, a 100.',
      transform:
        'Cuando la gente está de pie, con una copa en la mano, falta muy poco para que baile. Benito aprovecha ese momento: lanza un ritmo que todos reconocen, se mete en el centro del corro y pasa el saxo por encima de las palmas. El cóctel ya no espera a la fiesta, porque la fiesta es esa.',
      testimonialsTitle: 'Opiniones de parejas y clientes',
      testimonialsDescription: 'Reseñas reales de bodas, cumpleaños y fiestas con el saxo de Benito.',
      testimonials: [
        {
          name: 'Clara Sánchez',
          role: 'Cumpleaños',
          quote:
            'Benito toca de maravilla, es divertido y anima a todos fenomenal. Gracias por amenizar mi cumpleaños!!',
        },
      ],
      addGeneralTestimonials: true,
      repertoire: {
        intro:
          'Traed vuestra lista y le damos forma. Si os casáis en la playa o en la sierra, esta selección tiene mucho ritmo.',
        moments: [
          {
            title: 'Ceremonia',
            description: 'Calidez y sencillez, como Stand by Me o The Moment.',
          },
          {
            title: 'Cóctel de pie',
            description: 'Sabor latino, como Lambada o Dos Gardenias.',
          },
          {
            title: 'Barra libre',
            description: 'Lo que suena hoy, como Si antes te hubiera conocido o La Morocha.',
          },
        ],
        closing: 'Escribidme con vuestros gustos y os respondo con la lista completa.',
      },
      videos: [
        {
          id: 'Js7y7iF2bOQ',
          title: 'Saxo para animar el cóctel',
          description: 'Copas en alto y el saxo en medio del corro.',
        },
        {
          id: 'nK8RIgIeID4',
          title: 'La casita de Bad Bunny en el cóctel',
          description: 'Reguetón con saxo antes de sentarse a la mesa.',
        },
        {
          id: 'xc1HRWgJVI4',
          title: 'Será porque te amo, remix',
          description: 'Un estribillo de siempre con ritmo de fiesta.',
        },
      ],
    },
  },
  'saxofonista-para-bodas-en-murcia': {
    serviceContext:
      'Murcia es una ciudad donde muchas bodas se viven con cercanía, un cóctel largo y espacios amplios en fincas y haciendas donde la música tiene que acompañar sin invadir. También es habitual que el banquete y la barra libre tengan mucho peso dentro de la celebración.',
    logisticsAngle:
      'En Murcia suelo coordinarme con fincas, haciendas y espacios de boda donde el timing del cóctel y la entrada al banquete marcan mucho la experiencia.',
    musicAngle:
      'En Murcia suele funcionar muy bien una combinación de elegancia en ceremonia y cóctel con un tramo final más energético para barra libre y Saxo + DJ.',
    bookingAngle:
      'Para bodas en Murcia, lo más importante al pedir presupuesto suele ser definir fecha, finca o espacio, momentos de actuación y si queréis un final de fiesta más potente.',
    venueStyle: 'fincas, haciendas y espacios de boda de la Región de Murcia',
    proofHighlights: [
      'Propuesta muy trabajada para bodas en Murcia donde el cóctel, la entrada al banquete y la barra libre son momentos clave.',
      'Cobertura habitual en Murcia, Cartagena, Molina de Segura y Lorca.',
      'Muy buena integración con fincas cercanas y formatos saxo + DJ cuando la fiesta necesita un extra de energía.',
    ],
    faqVariants: {
      price:
        'El presupuesto en Murcia suele depender mucho de si queréis solo cóctel, varios bloques durante el día o un formato más potente para banquete y barra libre.',
      fit:
        'En Murcia encaja especialmente bien cuando buscáis acompañar una ceremonia emotiva, dar ambiente a un cóctel largo y rematar con una fiesta muy viva.',
      travel:
        'Sí. Trabajo bodas en Murcia capital y en zonas cercanas como Cartagena, Molina de Segura y Lorca, adaptando desplazamiento, montaje y horarios al tipo de finca o espacio.',
      timing:
        'En Murcia conviene reservar con antelación, sobre todo en primavera y verano, porque muchas bodas se concentran en sábados y en fincas con mucho movimiento.',
      personalization:
        'Sí. El repertorio se ajusta a la energía que queréis en cada momento, desde una ceremonia más emocional hasta un banquete o barra libre con más fuerza.',
    },
    content: {
      trustPoints: [
        'Disponible para bodas en Murcia capital y en toda la Región: Cartagena, Lorca, Torre Pacheco, el Mar Menor y el Noroeste.',
        'En la Región he tocado en bodas en la Finca Jurosa y en La Herencia Celebraciones, en Torre Pacheco, y también en Blanca y Calasparra, además de muchos otros eventos en Larache, el Mercado de Correos o Los Alcázares.',
        'Murcia es mi casa. Conozco sus fincas, sus tiempos y sus ganas de fiesta, y eso se nota desde la primera canción.',
      ],
      bio: [
        'En la Región de Murcia toca en casa: ha actuado en bodas en la Finca Jurosa, La Herencia Celebraciones, Blanca y Calasparra, en Larache Eventos, en el Mercado de Correos de Murcia y en La Terraza del Mar de Isla Plana, además de otros eventos, cumpleaños y galas.',
      ],
      venues: [
        'Finca Jurosa, Torre Pacheco',
        'La Herencia Celebraciones, Torre Pacheco',
        'Larache Eventos, Los Ramos',
        'Mercado de Correos, Murcia',
        'Spinosa, Los Alcázares',
        'La Terraza del Mar, Isla Plana',
      ],
      serviceDescription:
        'Una boda en Murcia se saborea de pie: jardines amplios, estación de mariscos, ostras, tacos y unos 143 invitados de media en las fincas. Benito conoce bien ese cóctel, porque lo ha tocado muchas veces, y sabe convertirlo en el momento del que todos hablan al día siguiente.',
      moments: [
        'En la iglesia o en el jardín de la finca. En una boda en Blanca tocó dentro del templo, y la reseña lo resume así: «lo hizo muy bonito».',
        'Mientras unos van a por marisco y otros a por la segunda cerveza, el saxo va de grupo en grupo. Empieza de fondo y acaba, como en la Finca Jurosa, con los más jóvenes dándolo todo.',
        'En Torre Pacheco acompañó a los novios hasta el salón y en su reseña lo recuerdan como «súper chulo». La misma idea sirve para vuestra entrada, con la canción que más os represente.',
        'Después de cenar, latino, pop y house con el saxo dentro de la pista. Junto a vuestro DJ o con sus bases, aguanta el ritmo hasta que sale la recena.',
      ],
      extrasIntro:
        'El cóctel en el jardín es el corazón de muchas bodas murcianas. El saxo empieza suave entre las estaciones de comida y, cuando llega el baile, ya conoce a todos los invitados.',
      extras: [
        'Repertorio que empieza de fondo en el cóctel y acaba con los temas que piden los amigos.',
        'Coordinación previa con vuestro DJ y con la finca, con la ventaja de haber tocado ya en varias de la Región.',
        'Equipo de sonido de hasta 2400W incluido en el precio, para jardines grandes y salones acristalados.',
        'Formato según la época: octubre, el mes con más bodas, es perfecto para el jardín; en septiembre, si cae una tormenta, Benito sigue tocando a cubierto.',
      ],
      answerBlockIntro:
        'Contratáis a alguien de la tierra, con reseñas de parejas que se han casado muy cerca de vosotros.',
      offer:
        'Saxo para la iglesia, el cóctel, la entrada al salón, la barra libre o el día completo. Cubre toda la Región con su propio equipo, de Torre Pacheco, a 43 km de la capital, a Lorca o Calasparra, a poco más de 70.',
      transform:
        'Lo cuentan quienes ya lo han vivido: música de fondo que va subiendo, invitados que se acercan y un cóctel que parece ya la fiesta. Benito observa quién mueve el pie, se planta a su lado y contagia al resto. En casa se toca con más ganas, y vuestros invitados lo van a notar.',
      testimonialsTitle: 'Opiniones de bodas en la Región de Murcia',
      testimonialsDescription:
        'Parejas que se han casado en Torre Pacheco, Blanca, Calasparra y Murcia con el saxo de Benito.',
      testimonials: [
        {
          name: 'David Fernández',
          role: 'Boda en Finca Jurosa, Torre Pacheco',
          quote:
            '100% recomendable. Lo contratamos mi chica y yo para nuestra boda con el objetivo de amenizar un poco el cóctel y fue uno de los momentos más divertidos de la boda. No solo hizo más ameno el cóctel con música de fondo sino que también animó a los más jóvenes para que lo dieran todo con música más actual. Uno de los MVPs del evento sin duda',
        },
        {
          name: 'Alberto Martinez Gomez',
          role: 'Boda en La Herencia Celebraciones, Torre Pacheco',
          quote:
            'Amenizó y animó a todo el mundo con su saxofón y fue muy divertido. Luego en nuestra entrada al salón también nos acompañó y fue súper chulo! Todos nuestros invitados quedaron encantados con su trabajo.',
        },
        {
          name: 'maria semitiel martinez',
          role: 'Boda en Blanca',
          quote:
            'Un gran profesional muy recomendado, en mi boda nos tocó en la iglesia y lo hizo muy bonito, a todo el mundo le encantó lo fino y emocionante que quedó. Lo volvería a contratar !! Gracias Benito!!',
        },
        {
          name: 'Tania Villegas martinez',
          role: 'Boda en Calasparra',
          quote:
            'Fue un auténtico profesional desde el primer momento, cuidando cada detalle y adaptándose perfectamente al ambiente. Su música creó una atmósfera increíble y consiguió emocionar y animar a todos los invitados. Mucha gente nos felicitó por él y quedó encantada con su actuación.',
        },
        {
          name: 'Estefanía Fernández',
          role: 'Murcia',
          quote:
            'fue contratado tanto para ceremonia como para el cóctel y en cada momento sonaba la canción idónea Es muy dinámico en el cóctel y los invitados lo disfrutan mucho!',
        },
      ],
      addGeneralTestimonials: false,
      repertoire: {
        intro:
          'Vuestra boda, vuestras canciones. Para una finca con jardín, cóctel largo y muchos amigos, yo empezaría así.',
        moments: [
          {
            title: 'Iglesia o jardín',
            description: 'Baladas que casi todos conocen, como A Thousand Years o Perfect.',
          },
          {
            title: 'Cóctel con estaciones',
            description: 'Soul y clásicos con chispa, como Stand by Me o Money.',
          },
          {
            title: 'Barra libre',
            description: 'Lo que más se canta ahora, como Si antes te hubiera conocido o Pepas.',
          },
        ],
        closing: 'Si tenéis dudas, llamadme y repasamos juntos el resto de temas.',
      },
      videos: [
        {
          id: 'Js7y7iF2bOQ',
          title: 'Saxo para animar el cóctel',
          description: 'Así se rompe el hielo: saxo, invitados y cero distancia.',
        },
        {
          id: 'Ddl7Zv5NK-K',
          title: 'Conga del cóctel al banquete',
          description: 'La conga que lleva a todos hasta su mesa.',
        },
        {
          id: 'DXUuknxMexA',
          title: 'La fiesta no para',
          description: 'Una canción más, y otra, con la pista entregada.',
        },
      ],
    },
  },
  'saxofonista-para-bodas-en-alicante': {
    serviceContext:
        'Alicante es una ciudad mediterránea donde conviven bodas en fincas, hoteles, villas y espacios junto al mar, muchas veces con espacios exteriores y un cóctel muy protagonista. En este tipo de celebraciones la música tiene que acompañar bien la luz, el entorno y el paso natural hacia la fiesta.',
      logisticsAngle:
        'En Alicante suelen importar mucho la coordinación con hoteles, fincas de interior, espacios junto al mar y bodas de destino donde cada bloque del evento tiene un ritmo distinto.',
    musicAngle:
      'En Alicante funciona especialmente bien una mezcla de elegancia mediterránea para el cóctel y un tramo de fiesta muy dinámico para banquete, barra libre o Saxo + DJ.',
      bookingAngle:
        'Cuando la boda es en Alicante, lo más útil es concretar fecha, tipo de espacio, si hay organización de boda y si queréis un servicio más de cóctel elegante o más enfocado a fiesta.',
      venueStyle: 'organizadores de bodas, fincas, hoteles, villas y espacios junto al mar de Alicante',
    proofHighlights: [
      'Servicio muy adaptado a bodas de destino en Alicante, fincas de interior y celebraciones junto al mar.',
      'Cobertura habitual en Alicante, Elche, Benidorm y Altea.',
        'Buena coordinación con DJs, organizadores y espacios donde el saxo acompaña tanto el cóctel como la fiesta.',
    ],
    faqVariants: {
      price:
          'En Alicante el presupuesto suele variar según si la boda es en finca, hotel o espacio junto al mar, el número de bloques de actuación y la logística del espacio.',
      fit:
        'Sí. En Alicante el saxo funciona muy bien tanto en ceremonias y cócteles elegantes como en bodas de destino y fiestas con más energía frente al mar o en finca.',
      travel:
        'Sí. Trabajo bodas en Alicante y alrededores, incluyendo zonas como Elche, Benidorm y Altea, coordinando montaje, horarios y necesidades técnicas con cada espacio.',
      timing:
        'En Alicante hay bodas de mayo a octubre, así que conviene reservar pronto, sobre todo para octubre y septiembre, los meses con más bodas.',
      personalization:
        'Sí. El repertorio y el formato se adaptan a si buscáis una boda más elegante, más mediterránea o con una parte final muy enfocada a la fiesta.',
    },
    content: {
      trustPoints: [
        'Disponible para bodas en Alicante, Elche, Benidorm, Altea y toda la Costa Blanca hasta Dénia, además de Villena y el interior.',
        'En la provincia he tocado en bodas en La Masía de Chencho, en Elche; en Finca El Portazo y La Torreta de Bayona, en Mutxamel, y en Finca Marqués de Montemolar, en Altea, además de otras bodas, fiestas y eventos en Alicante ciudad, Biar, Benidorm, Calpe o Villena.',
        'El cóctel alrededor de una piscina pide movimiento. Voy de una orilla a otra con el saxo y nadie se queda lejos de la música.',
      ],
      bio: [
        'En la provincia de Alicante ha tocado en bodas en Elche, Mutxamel, Altea, Biar y la capital, con fincas como La Masía de Chencho, El Portazo, La Torreta de Bayona y Marqués de Montemolar, y también en el Meliá Villaitana de Benidorm, además de otras fiestas y eventos.',
      ],
      venues: [
        'La Masía de Chencho, Elche',
        'Finca El Portazo, Mutxamel',
        'La Torreta de Bayona, Mutxamel',
        'Finca Marqués de Montemolar, Altea',
        'Meliá Villaitana, Benidorm',
      ],
      serviceDescription:
        'Alicante tiene bodas de mayo a octubre y sitios muy distintos: jardines con laguna en Dénia, masías con piscina en el interior y hoteles en la Costa Blanca. El saxo pone un hilo común, del soul de la tarde a una noche que puede alargarse mucho.',
      moments: [
        'Casi nueve de cada diez matrimonios son civiles, y la ceremonia se monta a vuestro gusto. Un saxo en la terraza y la canción que sonaba cuando os conocisteis.',
        'Alrededor de la piscina o junto al agua, con una mesa de croquetas cerca. Benito toca soul y pop con solos que todos reconocen, y se lleva los aplausos de una orilla a la otra.',
        'Los novios entran, el saxo da la señal y la carpa se pone en pie. A mitad de cena, otra canción para que nadie se acomode demasiado.',
        'En Villena tocó con un DJ en una fiesta de los 90 y clavó los temas de la década. Esa complicidad es la que lleva a vuestra pista, con remember, dance o lo que más os guste.',
      ],
      extrasIntro:
        'Una piscina, una laguna o el mar al fondo: en muchas bodas de Alicante el agua está cerca. El saxo acompaña la tarde con soul y se une al DJ cuando la noche se alarga.',
      extras: [
        'Repertorio de soul y pop clásico para el cóctel, y de dance y remember para la noche.',
        'Coordinación previa con el DJ, para tocar a la vez y no por turnos, y con el hotel o la masía.',
        'Equipo de sonido de hasta 2400W incluido en el precio, con alcance para una zona de piscina o una carpa.',
        'Formato según la época: de mayo a octubre hay bodas todos los meses; si septiembre trae tormenta, Benito toca igual bajo una carpa.',
      ],
      answerBlockIntro:
        'El sitio lo elegís por las vistas. La música, por lo que va a pasar en la pista.',
      offer:
        'Una hora en el cóctel, una entrada sorpresa, una sesión con DJ o la boda entera. Se mueve con su equipo por toda la provincia: Elche, a 28 km de la capital; Benidorm, a 46; Altea, a 53; Villena, a 59; Calpe, a 64, y Dénia, a algo más de 90.',
      transform:
        'Benito conoce las bodas de aquí: ha tocado en Elche, Mutxamel, Altea y Biar, y sabe leer a la gente que tiene delante. Escucha qué pide el grupo, se sincroniza con el DJ y transforma un cóctel tranquilo en una pista con energía.',
      testimonialsTitle: 'Opiniones de parejas y clientes',
      testimonialsDescription:
        'Las tres primeras son de celebraciones en Villena, Alicante y Calpe. Las demás, de otras bodas y eventos.',
      testimonials: [
        {
          name: 'Angel Martinez',
          role: 'Fiesta remember de los 90 en Villena',
          quote:
            'Benito es un artista que transmite alegría cuando toca el saxo, se sincroniza muy bien con el DJ para tocar los temas. Tiene ritmo y sabe conectar con la gente que está de fiesta. Lo tuvimos en una fiesta remember de los 90 y tocó con acierto temas de aquella década. Es una apuesta acertada para fiestas y bodas.',
        },
        {
          name: 'Stephanie',
          role: 'Despedida en Alicante',
          quote:
            'We are so happy we booked Benito for my friend\'s hen-do party! He brought all the energy and added to the party :) Highly recommend booking him, we definitely will again!!',
        },
        {
          name: 'Marie Jimenez',
          role: 'Calpe',
          quote:
            'Gracias Benito. ¡Lo pasamos genial! ¡Fantástico! Eres un músico excelente y muy amable; gracias a ti, el ambiente estuvo increíble.',
          avatar: 'marie-jimenez',
        },
      ],
      addGeneralTestimonials: true,
      repertoire: {
        intro:
          'Decidís vosotros qué suena y cuándo. Para una boda de piscina y noche larga en la Costa Blanca, probad con esto.',
        moments: [
          {
            title: 'Ceremonia en la terraza',
            description: 'Música de cine y mucha ternura, como La Vita è Bella o The Moment.',
          },
          {
            title: 'Cóctel junto al agua',
            description: 'Solos de saxo míticos, como Careless Whisper y Baker Street.',
          },
          {
            title: 'Noche remember',
            description: 'Dance de ayer y de hoy, como Freed From Desire o We Found Love.',
          },
        ],
        closing: '¿Sois más de otra década? Preguntadme por la lista completa.',
      },
      videos: [
        {
          id: 'Ajuzs8lrC-M',
          title: 'Todos a bailar en el cóctel',
          description: 'Nadie esperó a la barra libre para empezar a bailar.',
        },
        {
          id: 'nK8RIgIeID4',
          title: 'La casita de Bad Bunny en el cóctel',
          description: 'Decorado, reguetón y saxo en un cóctel nada tranquilo.',
        },
        {
          id: 'DXUuknxMexA',
          title: 'La fiesta no para',
          description: 'Saxo y pista a tope, sin mirar el reloj.',
        },
      ],
    },
  },
  'saxofonista-para-bodas-en-almeria': {
    serviceContext:
      'Almería es una ciudad mediterránea con bodas muy marcadas por la luz, el clima seco, las terrazas, los hoteles y los espacios abiertos cerca del mar o en fincas de la provincia. En este tipo de celebraciones suele funcionar muy bien una propuesta musical que acompañe con elegancia al inicio y gane energía cuando llega el banquete o la barra libre.',
    logisticsAngle:
      'En Almería suelen ser importantes los montajes en exterior, la coordinación con hoteles, terrazas, fincas y espacios costeros, y un sonido bien planteado para que el directo encaje con el ritmo real del evento.',
    musicAngle:
      'En Almería suele funcionar muy bien un servicio que arranca elegante en ceremonia o cóctel y termina con más interacción en banquete, entrada a barra libre o formato Saxo + DJ.',
    bookingAngle:
      'Para bodas en Almería, lo más práctico es definir fecha, espacio, si hay exterior o interior y qué momentos queréis reforzar con el saxo.',
    venueStyle: 'hoteles, terrazas, fincas y espacios de boda de la provincia de Almería',
    proofHighlights: [
      'Formato pensado para bodas en Almería donde el entorno y los espacios abiertos piden una propuesta elegante y flexible.',
      'Cobertura habitual en Almería, Roquetas de Mar, El Ejido y Aguadulce.',
      'Muy buena adaptación a bodas costeras y celebraciones donde el directo debe acompañar sin frenar el ritmo del evento.',
    ],
    faqVariants: {
      price:
        'En Almería el presupuesto depende de la fecha, el espacio, el montaje en interior o exterior y si queréis saxo en uno o varios momentos de la boda.',
      fit:
        'Sí. En Almería el saxo encaja muy bien en bodas mediterráneas, terrazas, hoteles, fincas y espacios abiertos donde se busca una mezcla de elegancia, ambiente y fiesta.',
      travel:
        'Sí. Trabajo bodas en Almería y zonas cercanas como Roquetas de Mar, El Ejido y Aguadulce, coordinando horarios, montaje y necesidades de sonido con cada espacio.',
      timing:
        'En Almería conviene consultar disponibilidad con tiempo: septiembre es el mes con más bodas, seguido de octubre y junio.',
      personalization:
        'Sí. El repertorio y la intensidad del directo se adaptan al estilo de la boda, al espacio y a si queréis más protagonismo en ceremonia, cóctel, banquete o barra libre.',
    },
    content: {
      trustPoints: [
        'Disponible para bodas en Almería y toda la costa, de Almerimar y Roquetas de Mar a Mojácar y Vera, y en los cortijos de Níjar.',
        'En Almería he tocado en bodas en el Hotel AR Golf Almerimar y en Vera, además de otros eventos por toda España.',
        'Aquí casi todo se celebra al aire libre. Llevo sonido para la ceremonia y para la fiesta, y así la música os sigue de la terraza a la piscina.',
      ],
      bio: [
        'En la provincia de Almería ha tocado en bodas en el Hotel AR Golf Almerimar, con saxo en la ceremonia y en la fiesta, y en Vera, con los invitados bailando un temazo tras otro, además de otros eventos por toda España.',
      ],
      venues: [
        'Hotel AR Golf Almerimar',
      ],
      serviceDescription:
        'En Almería la boda se vive fuera: una terraza en Mojácar, un cortijo cerca del Cabo de Gata o el jardín de un hotel, con unos 124 invitados de media en las fincas. El saxo de Benito encaja en ese aire libre, primero ligero y luego con ganas de fiesta.',
      moments: [
        'Cielo abierto y un pasillo entre sillas. Tras una boda en Almerimar le escribieron que su música «le dio un toque mágico a la ceremonia», y eso es lo que busca en cada una.',
        'Mesas con cosas ricas, la piscina al lado y nadie con prisa. Bossa nova con los pies en el suelo, y un poco más de ritmo cuando alguien se quita los zapatos.',
        'Cenar en una terraza ya es media fiesta. El saxo anuncia a los novios, da una vuelta por las mesas y deja a todos con ganas de lo que viene.',
        'En Vera la pareja quería canciones de fiesta y tuvo una hora entera de temazos. Solo o con DJ, ese es el plan: saxo en directo y poca gente sentada.',
      ],
      extrasIntro:
        'Terraza, piscina o jardín de hotel: la boda respira al aire libre casi de principio a fin. Bajo el cielo abierto, el saxo tiene que oírse bien y mantener viva la fiesta.',
      extras: [
        'Repertorio de bossa nova para la terraza y de temazos para la pista.',
        'Coordinación previa con el hotel, el cortijo o el restaurante de playa, sobre todo si tiene su propia música.',
        'Equipo de sonido de hasta 2400W incluido en el precio, pensado para que al aire libre no se pierda ni una nota.',
        'Formato según la época: junio apenas suma un día de lluvia y septiembre es el mes con más bodas; los dos invitan a tocar fuera de principio a fin.',
      ],
      answerBlockIntro:
        'Con buen tiempo y buena gente, solo falta la chispa. Benito la lleva en el saxo.',
      offer:
        'Ceremonia emotiva, cóctel animado o una hora de fiesta sin respiro: elegís una parte o la boda entera. Llega con su equipo a Roquetas de Mar, a 21 km de la capital; a Níjar, a 37; a Almerimar, a 42, y a Mojácar y Vera, a menos de 90.',
      transform:
        'Muchos cortijos y hoteles tienen habitaciones, y eso invita a disfrutar con calma. Benito toca igual: se mezcla con los invitados como uno más, emociona en la ceremonia y, cuando le pedís fiesta, la da hasta que no queda nadie en la silla.',
      testimonialsTitle: 'Opiniones de parejas y clientes',
      testimonialsDescription:
        'Las dos primeras son de bodas en la provincia, en Almerimar y en Vera. Las demás, de otras bodas y eventos.',
      testimonials: [
        {
          name: 'Isa Vartolomei',
          role: 'Boda en Hotel AR Golf Almerimar',
          quote:
            'Mil gracias por tu increíble actuación en nuestra boda! […] Tocaste de maravilla, con una sensibilidad y profesionalismo que no solo nos emocionó a nosotros, sino también a todos nuestros invitados. Tu música le dio un toque mágico a la ceremonia y a la celebración.',
        },
        {
          name: 'Kyle Mann',
          role: 'Boda en Vera',
          quote:
            'Benito tocó en nuestra boda y fue fenomenal! Lo hemos pasado super bien y todos nuestros invitados nos comentaron cuánto disfrutaron esa parte del día. Queríamos canciones de fiesta y Benito nos dio una hora de temazos con toda la gente bailando! Lo recomiendo mucho. Muchas gracias Benito!',
          avatar: 'kyle-mann',
        },
      ],
      addGeneralTestimonials: true,
      repertoire: {
        intro:
          'Escoged las canciones que os hagan sentir en casa. Esta mezcla va bien con una boda de terraza, piscina y noche larga.',
        moments: [
          {
            title: 'Ceremonia al aire libre',
            description: 'Temas luminosos, como Viva la Vida o Sky Full of Stars.',
          },
          {
            title: 'Cóctel junto a la piscina',
            description: 'Bossa nova fresca, como Chega de Saudade o Blue Bossa.',
          },
          {
            title: 'Temazos',
            description: 'Para una hora sin sentarse, como Safe and Sound o Infinity.',
          },
        ],
        closing: 'Mandadme un mensaje y os enseño todo lo que toco.',
      },
      videos: [
        {
          id: 'nK8RIgIeID4',
          title: 'La casita de Bad Bunny en el cóctel',
          description: 'Una idea de los novios, un saxo y todo el cóctel bailando.',
        },
        {
          id: 'xc1HRWgJVI4',
          title: 'Será porque te amo, remix',
          description: 'El estribillo que nadie se calla, ahora con saxo.',
        },
        {
          id: '0Jxvc0mYRXI',
          title: 'Show de saxo en la barra libre',
          description: 'Saxo en plena barra libre, a petición de los novios.',
        },
      ],
    },
  },
  'saxofonista-para-bodas-en-barcelona': {
    serviceContext:
      'Barcelona es una ciudad mediterránea con bodas urbanas, masías, hoteles singulares y muchas celebraciones de destino donde la estética y la producción están muy cuidadas. En este tipo de bodas suele importar mucho que la música encaje con distintos espacios, timings y perfiles de invitados.',
      logisticsAngle:
        'En Barcelona suele ser clave la coordinación con organizadores de bodas, hoteles, fincas premium y bodas urbanas o de destino con una producción muy cuidada.',
    musicAngle:
      'En Barcelona propongo un directo elegante y moderno, con un cóctel muy fino y un tramo final con presencia escénica y mucha energía.',
    bookingAngle:
      'Para bodas en Barcelona suele ayudar mucho concretar si el evento es urbano, de destino o en finca, y si queréis más protagonismo en el cóctel, el banquete o la fiesta.',
      venueStyle: 'organizadores de bodas, hoteles premium, fincas y espacios de boda de Barcelona',
    proofHighlights: [
      'Propuesta muy orientada a bodas urbanas, de destino y celebraciones premium en Barcelona.',
      'Cobertura habitual en Barcelona, Sitges, Mataró y Sant Cugat del Vallès.',
        'Buena coordinación con organizadores, DJs y espacios donde la estética y el ritmo del evento importan mucho.',
    ],
    faqVariants: {
      price:
          'En Barcelona el presupuesto depende bastante del tipo de espacio, del número de intervenciones y de la coordinación técnica que necesite la boda.',
      fit:
        'Sí. En Barcelona el saxo encaja muy bien en bodas urbanas, de destino y celebraciones premium donde se busca una propuesta elegante, moderna y bien integrada.',
      travel:
        'Sí. Hablo antes con el espacio y con vuestro organizador, si lo tenéis, para que el saxo encaje en cada momento. Me desplazo a bodas en Barcelona y zonas cercanas como Sitges, Mataró y Sant Cugat del Vallès.',
      timing:
        'En Barcelona conviene reservar con tiempo, especialmente para junio, septiembre y mayo, los meses con más bodas.',
      personalization:
        'Sí. El repertorio se ajusta al estilo de la boda y al tipo de público, tanto si buscáis un cóctel más fino como una fiesta con más presencia escénica.',
    },
    content: {
      trustPoints: [
        'Disponible para bodas en Barcelona, el Penedès, el Maresme y el Garraf, y en localidades como Sitges, Mataró, Sabadell o Vic.',
        'En Cataluña he tocado en una boda en el Castell d’Empordà, además de otros eventos por toda España, en hoteles de 4 y 5 estrellas y en presentaciones de marca.',
        'Con unos noventa invitados se puede mirar a todos a la cara. Toco cerca, sin escenario de por medio, y cada mesa tiene su momento.',
      ],
      bio: [
        'En Cataluña ha tocado en una boda en el Castell d’Empordà, además de otros eventos por toda España. Se mueve con la misma soltura entre el jazz de un aperitivo tranquilo y el house de una sesión con DJ, y tiene un saxo con leds para cuando se apagan las luces.',
      ],
      venues: [
        'Castell d’Empordà, La Bisbal d’Empordà',
      ],
      serviceDescription:
        'Muchas bodas de Barcelona son más pequeñas de lo que se piensa: las fincas y masías rondan los noventa invitados de media. Una masía con jardín, una casa de cava en el Penedès o un restaurante frente al mar piden un saxo con gusto, que cuide los detalles y esté cerca de cada invitado.',
      moments: [
        'Casi todas las bodas de aquí son civiles y se celebran en el propio jardín. El saxo os acompaña hasta el sitio con vuestra canción y vuelve a sonar en el sí.',
        'Una copa de cava, un arroz recién hecho y grupos pequeños. Benito toca jazz con aire moderno y se para con cada uno, porque aquí da tiempo a estar con todos.',
        'En una sala de piedra o con vistas al mar, basta un saxo para que cambie el aire. Entra con vosotros, da la vuelta al salón y deja a la gente con ganas de más.',
        'House y dance pop con saxo en directo, codo con codo con el DJ. En una pista de noventa personas no hay última fila.',
      ],
      extrasIntro:
        'Con unos noventa invitados todo queda cerca, también la música. En una masía o en una casa de cava, el saxo suena con gusto, sin imponerse, y la pista se llena igual.',
      extras: [
        'Repertorio de jazz moderno para el aperitivo, y de house y dance pop para la pista.',
        'Coordinación previa con la masía, la casa de cava o el restaurante, ya que algunos trabajan con su propio equipo de música, y Benito se integra con él.',
        'Equipo de sonido de hasta 2400W incluido en el precio, ajustado al tamaño real de la boda para que se oiga bien y se pueda conversar.',
        'Formato según la época: junio, con 25 grados de máxima media, es una delicia en el jardín; en septiembre, si llueve, el saxo suena igual de bien bajo techo.',
      ],
      answerBlockIntro:
        'En una boda pequeña no hay público, hay personas. Benito toca para ellas, una a una, hasta que todas forman parte de la fiesta.',
      offer:
        'Un saxofonista para la ceremonia, el aperitivo, la cena o la pista, en el formato que mejor os encaje. Lleva su propio equipo a Mataró, a 33 km de Barcelona; a Sitges, a 41; a Vilafranca del Penedès, a 55, y a Vic, a 70.',
      transform:
        'Una boda bonita puede quedarse en eso, en bonita. Benito le añade pulso: escucha el ambiente, busca la canción que hace levantar la cabeza a todos y se mete en el grupo con el saxo. Cuando se quieren dar cuenta, los amigos de uno y la familia del otro ya bailan en el mismo corro.',
      testimonialsTitle: 'Opiniones de parejas y clientes',
      testimonialsDescription: 'Así cuentan su experiencia quienes ya han celebrado con Benito.',
      testimonials: [],
      addGeneralTestimonials: true,
      repertoire: {
        intro:
          'La lista la hacéis vosotros. Para una boda en una masía o entre viñas, una propuesta actual y elegante sería esta.',
        moments: [
          {
            title: 'Ceremonia en el jardín',
            description: 'Pop que emociona, como Viva la Vida o Perfect.',
          },
          {
            title: 'Aperitivo con cava',
            description: 'Jazz con mucho estilo, como Take Five o Wave.',
          },
          {
            title: 'Pista',
            description: 'Electrónica con saxo, como Titanium o Safe and Sound.',
          },
        ],
        closing: '¿Os falta vuestra canción? Preguntadme y os paso todo el repertorio.',
      },
      videos: [
        {
          id: 'Ajuzs8lrC-M',
          title: 'Todos a bailar en el cóctel',
          description: 'Un aperitivo que se convierte en baile sin que nadie lo anuncie.',
        },
        {
          id: 'cxNwwvrbJI8',
          title: 'Entrada a banquete con We Found Love',
          description: 'Dance, saxo y toda la sala mirando hacia la puerta.',
        },
        {
          id: 'DXUuknxMexA',
          title: 'La fiesta no para',
          description: 'El saxo dentro de la pista, a un palmo de la gente.',
        },
      ],
    },
  },
  'saxofonista-para-bodas-en-madrid': {
    serviceContext:
        'Madrid es una ciudad con bodas muy variadas: fincas exclusivas, hoteles, espacios urbanos y celebraciones donde la producción y la coordinación con organizadores suelen tener mucho peso. En este tipo de eventos la música necesita integrarse bien en un ritmo cuidado y en varios momentos del día.',
      logisticsAngle:
        'En Madrid suelen pesar mucho la coordinación con organizadores, el nivel técnico del espacio y el encaje exacto entre ceremonia, cóctel, banquete y fiesta.',
    musicAngle:
      'En Madrid funciona muy bien una propuesta versátil que pase de la elegancia del día a una fiesta con mucha presencia, especialmente en formato Saxo + DJ.',
    bookingAngle:
        'En bodas de Madrid ayuda mucho definir desde el principio espacio, organizador, ritmo de cada bloque y si el saxo tendrá un papel más elegante, más festivo o mixto.',
      venueStyle: 'organizadores de bodas, fincas exclusivas, hoteles y espacios premium de Madrid',
    proofHighlights: [
      'Servicio muy adaptado a bodas premium y producciones cuidadas en Madrid.',
      'Cobertura habitual en Madrid, Alcalá de Henares, Pozuelo de Alarcón y San Lorenzo de El Escorial.',
        'Buena coordinación con organizadores, técnicos y DJs cuando el evento exige precisión y presencia escénica.',
    ],
    faqVariants: {
      price:
        'En Madrid el presupuesto depende bastante del tipo de espacio, del número de bloques de actuación y del nivel de coordinación técnica que requiera el evento.',
      fit:
        'Sí. En Madrid el saxo encaja muy bien en bodas donde hay varios momentos marcados y se necesita una propuesta elegante al principio y más potente al final.',
      travel:
          'Sí. Me coordino con vuestro DJ, con el espacio y con el organizador, si lo hay, antes del día de la boda. Trabajo bodas en Madrid y alrededores, incluyendo zonas como Alcalá de Henares, Pozuelo y San Lorenzo de El Escorial.',
      timing:
          'En Madrid conviene consultar disponibilidad cuanto antes, sobre todo en junio y septiembre, que son los meses con más bodas.',
      personalization:
        'Sí. El servicio se puede enfocar más a ceremonia y cóctel o ganar peso en banquete y Saxo + DJ, según el papel que queráis dar al directo.',
    },
    content: {
      trustPoints: [
        'Disponible para bodas en Madrid capital y en la provincia, de Alcalá de Henares a San Lorenzo de El Escorial.',
        'En Madrid he tocado en bodas en la Finca la Peraleña y en Quinta La Jara, y en un evento de empresa en el Hotel Montera, en plena Gran Vía, además de otros eventos por toda España.',
        'En un cóctel con puestos y barras, los invitados no paran quietos. Toco caminando entre ellos, con micro inalámbrico, y la música llega a todos los rincones.',
      ],
      bio: [
        'En Madrid conoce el campo y la ciudad: ha tocado en bodas en la Finca la Peraleña, en Villanueva de Perales, y en Quinta La Jara, en Valdetorres de Jarama, y en un evento de empresa en el Hotel Montera de la Gran Vía, además de más de 300 bodas y eventos en toda su trayectoria.',
      ],
      venues: [
        'Finca la Peraleña, Villanueva de Perales',
        'Quinta La Jara, Valdetorres de Jarama',
        'Hotel Montera, Curio Collection by Hilton, Gran Vía',
      ],
      serviceDescription:
        'En Madrid una boda puede ser en una finca camino de la sierra o en un edificio histórico del centro, con unos 120 invitados de media en las fincas. El saxo se adapta al sitio: jazz con el primer vermut, sorpresa en el banquete y sonido de club cuando se abre la sala de baile.',
      moments: [
        'Ocho de cada diez matrimonios en la provincia son civiles, así que la pareja decide casi todo, también la música. El saxo pone un tema vuestro a la entrada, a los anillos y a la salida.',
        'Quesos, risotto, vermut, mojitos: cada puesto reúne a un grupo distinto. Benito pasa por todos con jazz, soul y versiones pop, y une a los amigos de uno con la familia del otro.',
        'Una entrada con saxo cambia el tono de la cena desde el primer minuto. Entre plato y plato puede volver con un tema corto que levante las mesas.',
        'Hay fincas y edificios con sala propia de discoteca. Ahí el saxo suena a club: house y EDM sobre la sesión del DJ, con saxo de leds si queréis más espectáculo.',
      ],
      extrasIntro:
        'Una finca camino de la sierra y un edificio del centro no se parecen en nada, y un cóctel de puestos tampoco se parece a una discoteca. El saxo cambia de estilo con cada ambiente.',
      extras: [
        'Repertorio de jazz y soul para el cóctel, y de house y EDM para la discoteca.',
        'Coordinación previa con el DJ y con el espacio, sobre todo donde la música va en exclusiva con la casa.',
        'Equipo de sonido de hasta 2400W incluido en el precio, ajustado al jardín de una finca o a una sala del centro.',
        'Formato según la época: en junio, el mes con más bodas, el cóctel pide jardín; en invierno, el saxo gana cercanía en un salón de ciudad.',
      ],
      answerBlockIntro:
        'Si vuestros amigos ya han ido a muchas bodas, dadles algo que recuerden: un saxofonista tocando a un metro de ellos.',
      offer:
        'Una actuación a vuestra medida, desde un solo momento hasta la boda completa, en solitario o con DJ. Trabaja igual en la Gran Vía que en Valdemorillo, a unos 40 km del centro, porque lleva su sonido y lo prepara antes de que lleguen los invitados.',
      transform:
        'En una boda con tantos estímulos, entre puestos, barras y luces, el directo es lo que consigue que todos miren al mismo sitio. Benito aparece entre la gente, toca a vuestro lado y convierte grupos que no se conocían en una sola pista.',
      testimonialsTitle: 'Opiniones de parejas y clientes',
      testimonialsDescription: 'Reseñas de bodas y eventos en los que ha tocado Benito por España.',
      testimonials: [],
      addGeneralTestimonials: true,
      repertoire: {
        intro:
          'El repertorio lo decidís vosotros. Como punto de partida, así podría sonar una boda en Madrid, de la finca al club.',
        moments: [
          {
            title: 'Ceremonia',
            description: 'Canciones actuales con emoción, como Perfect o Viva la Vida.',
          },
          {
            title: 'Cóctel con puestos y vermut',
            description: 'Jazz con ritmo, como Fly Me to the Moon o Take Five.',
          },
          {
            title: 'Discoteca',
            description:
              'Himnos de club con saxo, como Titanium, Levels o Give Me Everything Tonight.',
          },
        ],
        closing: 'Contadme qué escucháis y vemos juntos la lista completa.',
      },
      videos: [
        {
          id: 'nK8RIgIeID4',
          title: 'La casita de Bad Bunny en el cóctel',
          description:
            'Una pareja montó la casita de Bad Bunny en su cóctel y el saxo hizo el resto.',
        },
        {
          id: 'cxNwwvrbJI8',
          title: 'Entrada a banquete con We Found Love',
          description: 'Así suena una entrada al banquete con We Found Love y saxo en directo.',
        },
        {
          id: 'OgdHranFOTE',
          title: 'Si antes te hubiera conocido',
          description: 'El éxito de Karol G en versión saxo, para bailar.',
        },
      ],
    },
  },
  'saxofonista-para-bodas-en-malaga': {
    serviceContext:
        'Málaga y la Costa del Sol concentran muchas bodas de destino, celebraciones premium y eventos en espacios junto al mar, fincas y hoteles donde la experiencia del invitado es fundamental. En estas bodas suele haber varios espacios, un cóctel muy visual y una fiesta final con mucha energía.',
      logisticsAngle:
        'En Málaga suelen ser importantes la coordinación con bodas de destino, montajes premium, ritmos de cóctel al atardecer y espacios con mucha producción.',
    musicAngle:
      'En Málaga suele funcionar especialmente bien una propuesta elegante al inicio y muy energética al final, con mucho peso en cóctel, banquete y Saxo + DJ.',
    bookingAngle:
        'Cuando la boda es en Málaga, ayuda mucho saber si es una boda de destino, el tipo de espacio y qué peso tendrá la fiesta final dentro del evento.',
      venueStyle: 'espacios junto al mar, fincas premium, hoteles y espacios de boda de Málaga',
    proofHighlights: [
      'Formato muy trabajado para bodas de destino en Málaga y celebraciones premium en la Costa del Sol.',
      'Cobertura habitual en Málaga, Marbella, Estepona y Nerja.',
        'Buena adaptación a organizadores, DJs y producciones donde la estética y el ambiente del evento importan mucho.',
    ],
    faqVariants: {
      price:
          'En Málaga el presupuesto suele variar según si la boda es de destino, el tipo de espacio, los bloques de actuación y la producción que requiera el lugar.',
        fit:
          'Sí. En Málaga el saxo funciona muy bien en bodas premium, espacios junto al mar, fincas y celebraciones internacionales donde hay varios momentos y mucha importancia del ambiente.',
        travel:
          'Sí. Trabajo bodas en Málaga y alrededores, incluyendo Marbella, Estepona y Nerja, coordinando horarios, montaje y necesidades técnicas con cada espacio.',
      timing:
        'En Málaga conviene reservar con tiempo, especialmente para septiembre, octubre y junio, los meses en los que más bodas hay.',
        personalization:
          'Sí. El repertorio y el formato se adaptan tanto a un cóctel al atardecer elegante como a una barra libre con mucha interacción junto a DJ.',
    },
    content: {
      trustPoints: [
        'Disponible para bodas en Málaga y la Costa del Sol, de Nerja a Marbella, y también en los pueblos del interior.',
        'En la provincia he tocado en una boda en la Hacienda Fresneda María, en el Higuerón Hotel, en un cumpleaños frente al mar en La Cala y en el restaurante Amador, además de otros eventos.',
        'Cuando vienen invitados de varios países, no todos conocen las mismas canciones. Preparo un repertorio con éxitos internacionales y españoles para que nadie se quede fuera.',
      ],
      bio: [
        'En Málaga ha tocado en el interior, en la costa y en la capital: en la Hacienda Fresneda María, el Higuerón Hotel, el restaurante La Cala y el restaurante Amador, además de otros eventos por toda España.',
      ],
      venues: [
        'Higuerón Hotel, Curio Collection by Hilton, Benalmádena',
        'Hacienda Fresneda María, Villanueva del Rosario',
        'Restaurante La Cala, Benalmádena',
        'Restaurante Amador, Málaga',
      ],
      serviceDescription:
        'En Málaga hay quien se casa con los pies casi en la arena y quien prefiere un cortijo del interior, a menudo con invitados llegados de fuera. El saxo no necesita traducción: suave junto al mar, alegre en el patio y con todo cuando empieza la fiesta.',
      moments: [
        'Frente al mar o en un jardín mediterráneo, a veces en más de un idioma. Una melodía conocida consigue que todos se emocionen en el mismo instante.',
        'Olor a espetos, vino frío y brisa. Benito toca bossa nova y chill house entre los invitados, y se pone a bailar con quien se anime primero.',
        'Las noches cálidas permiten cenar al aire libre. El saxo acompaña la entrada y pasea entre las mesas con éxitos que se cantan igual en Málaga que en Londres.',
        'House y afrohouse con saxo en directo, al estilo de un beach club. Si la música exterior termina pronto, la sesión sigue dentro con la misma energía.',
      ],
      extrasIntro:
        'Playa o cortijo, invitados de aquí y de fuera, y noches para estar al aire libre. El saxo suena relajado junto al mar y saca toda su energía cuando llega el baile.',
      extras: [
        'Repertorio internacional: bossa nova y chill house junto al mar, y éxitos para invitados de cualquier país.',
        'Coordinación previa con el hotel, el beach club o la finca, porque la hora de la música exterior cambia de un municipio a otro.',
        'Equipo de sonido de hasta 2400W incluido en el precio, también para terrazas y jardines abiertos.',
        'Formato según la época: de junio a septiembre apenas llueve y casi todo puede ser fuera; en octubre, mejor con un salón preparado.',
      ],
      answerBlockIntro:
        'Reunir a gente de distintos sitios es fácil; hacer que bailen juntos lo es menos. Para eso está el saxo de Benito.',
      offer:
        'Actuaciones para ceremonia, cóctel, cena o fiesta, con bases propias o mano a mano con el DJ. Va con su equipo a la costa, con Marbella a unos 60 km de la capital y Torre del Mar a 36, y a cortijos del interior.',
      transform:
        'En Benalmádena recibió a los invitados de un cumpleaños con música suave y terminó con niños y adultos bailando. Ese es el camino que propone para vuestra boda: empezar relajados, con el mar o el campo delante, y acabar todos en la pista, vengan de donde vengan.',
      testimonialsTitle: 'Opiniones de parejas y clientes',
      testimonialsDescription:
        'Las dos primeras son de Málaga: una boda en Villanueva del Rosario y un cumpleaños en Benalmádena. Las demás, de otras bodas y eventos.',
      testimonials: [
        {
          name: 'Bryan Van Arkel',
          role: 'Boda en Hacienda Fresneda María',
          quote:
            'It was absolutely perfect! You were fantastic and brought so much energy to our wedding day. The mix of house, Latin and party vibes was amazing. Everyone was dancing and enjoying every second. […] Thank you for your energy and for giving us and our guests the best party ever',
        },
        {
          name: 'Jhonny Cisneros',
          role: 'Cumpleaños en Benalmádena',
          quote:
            'INCREÍBLE, Benito fue el alma de la fiesta! Benito ha animado mi cumpleaños en Benalmádena y ha excedido con creces mis expectativas y la de mis invitados. […] Benito le dió la bienvenida a nuestros invitados con música suave y a medida que avanzaba la noche, fue animando a todos los invitados (niños y adultos) con temas de moda y terminamos todos bailando y disfrutando al máximo cada minuto de la celebración.',
        },
      ],
      addGeneralTestimonials: true,
      repertoire: {
        intro:
          'Elegid lo que más os guste. Os dejo una idea para una boda en la Costa del Sol o en un cortijo, con invitados de aquí y de fuera.',
        moments: [
          {
            title: 'Ceremonia',
            description:
              'Canciones que se entienden en cualquier idioma, como Sky Full of Stars o Stand by Me.',
          },
          {
            title: 'Cóctel con brisa',
            description: 'Bossa nova relajada, como Garota de Ipanema o Desafinado.',
          },
          {
            title: 'Fiesta',
            description:
              'Éxitos internacionales con saxo, como Infinity, I’m Good o Don’t You Worry Child.',
          },
        ],
        closing:
          '¿Vuestros invitados vienen de fuera? Decidme de dónde y buscamos sus canciones en el repertorio completo.',
      },
      videos: [
        {
          id: 'Js7y7iF2bOQ',
          title: 'Saxo para animar el cóctel',
          description: 'Fiesta desde el cóctel, con el saxo a un paso de los invitados.',
        },
        {
          id: 'OgdHranFOTE',
          title: 'Si antes te hubiera conocido',
          description: 'Un éxito latino actual con saxo, listo para bailar.',
        },
        {
          id: '0Jxvc0mYRXI',
          title: 'Show de saxo en la barra libre',
          description: 'Los novios pidieron show en la barra libre y la pista respondió.',
        },
      ],
    },
  },
  'saxofonista-para-bodas-en-palma': {
    serviceContext:
        'Palma y Mallorca son un escenario muy habitual para bodas de destino en hoteles, villas, espacios junto al mar y fincas donde muchos invitados viajan desde fuera y todo se organiza con bastante detalle. En este tipo de celebraciones el ritmo del día, el cóctel al atardecer y la coordinación con el espacio tienen mucho peso.',
      logisticsAngle:
        'En Palma suelen ser importantes la coordinación con organizadores de destino, ritmos muy cerrados y espacios donde el saxo acompaña tanto la ceremonia como el cóctel al atardecer y la fiesta.',
    musicAngle:
      'En Palma propongo un directo elegante y mediterráneo durante el día, con un cierre más potente para banquete o barra libre.',
    bookingAngle:
      'En bodas de Palma ayuda mucho concretar si la boda es de destino, el tipo de villa, hotel o finca y qué momentos queréis destacar con el saxo.',
      venueStyle: 'hoteles, villas, fincas y espacios junto al mar de Mallorca',
    proofHighlights: [
      'Propuesta orientada a bodas de destino en Palma y celebraciones premium en Mallorca.',
      'Cobertura habitual en Palma, Calvià, Llucmajor y Alcúdia.',
        'Muy buena coordinación con organizadores y espacios donde el ritmo del evento y la experiencia del invitado son clave.',
    ],
    faqVariants: {
      price:
          'En Palma el presupuesto depende mucho del tipo de hotel, finca, villa o espacio junto al mar, del número de momentos de actuación y de la logística propia de la isla.',
        fit:
          'Sí. En Palma el saxo encaja muy bien en bodas de destino y celebraciones premium donde se busca acompañar ceremonia, cóctel al atardecer y una fiesta cuidada.',
        travel:
          'Sí. Puedo tocar en un hotel, una finca o una villa, y hablo antes con el lugar para preparar el sonido. Me desplazo a bodas en Palma y en otras zonas de Mallorca como Calvià, Llucmajor y Alcúdia.',
      timing:
        'En Palma conviene reservar con bastante antelación, sobre todo para octubre y septiembre, los dos meses con más bodas.',
      personalization:
        'Sí. El formato se adapta al estilo de la boda, al tipo de invitados y a si queréis más protagonismo en ceremonia, cóctel, banquete o fiesta final.',
    },
    content: {
      trustPoints: [
        'Disponible para bodas en Palma y en toda Mallorca, de Calvià y Sóller a Alcúdia, Manacor o Santanyí.',
        'En Mallorca he tocado en un restaurante de Palma y en un evento gastronómico en Cala Ratjada, con restaurantes que presentaban sus platos, además de otros eventos por toda España.',
        'En una possessió, el sí, el brindis y el baile cambian de rincón. Toco con micrófono inalámbrico y puedo tener el sonido listo en dos espacios.',
      ],
      bio: [
        'En Mallorca ha puesto el saxo a un evento gastronómico en Cala Ratjada y a un restaurante de Palma, además de otros eventos por toda España. Le gusta tocar en movimiento: del patio al jardín y del jardín a la pista, sin cables y sin quedarse quieto en un escenario. Pasa de la bossa nova al afrohouse según lo que pida la gente que tiene delante.',
      ],
      venues: [],
      serviceDescription:
        'Una boda en Mallorca puede vivirse entera dentro de una possessió: la clastra, los naranjos, la capilla, la terraza. Cada rincón tiene su propio carácter, y el saxo lo sigue, con aire mediterráneo al principio y con ritmo de club cuando la noche se anima.',
      moments: [
        'Junto a un lago, en un altar con la bahía al fondo o en una capilla de piedra. El saxo suena despacio y deja que la isla ponga el resto.',
        'La clastra es el patio de la casa y el mejor sitio para brindar. Benito toca bossa nova entre sus muros y saluda con el saxo a cada grupo que llega.',
        'Una cena bajo el cielo o en un claustro tiene algo de película. El saxo aparece de repente, camina entre las mesas y convierte un plato más en un recuerdo.',
        'Hay antiguos establos que hoy son discoteca. Allí el saxo cambia de piel: afrohouse, éxitos de verano y leds encendidos junto al DJ.',
      ],
      extrasIntro:
        'Una possessió se descubre paseando, del patio al jardín y de la capilla a la terraza. El saxo hace ese mismo paseo con los invitados y termina la noche con ritmo de club.',
      extras: [
        'Repertorio mediterráneo: bossa nova para el patio, y afrohouse y pop para la noche.',
        'Coordinación previa con la finca o el hotel y con vuestro DJ, para que el saxo entre en cada espacio con naturalidad.',
        'Equipo de sonido de hasta 2400W incluido en el precio, para jardines abiertos, claustros y salas interiores.',
        'Formato según la época: octubre, el mes con más bodas, conserva casi 24 grados de máxima media y se disfruta en el patio; en pleno verano, las noches piden baile al aire libre.',
      ],
      answerBlockIntro:
        'Mallorca se recuerda por los ojos. Con el saxo de Benito, vuestra boda se recordará también por el oído, y por lo que se bailó.',
      offer:
        'Saxo en directo para el momento que elijáis o para toda la celebración, en la ciudad o en cualquier punto de la isla. Llega con su equipo a Calvià, a 19 km de Palma; a Sóller, a 25; a Alcúdia, a 55, y a Cala Ratjada, a 81.',
      transform:
        'En una finca tan bonita es fácil que los invitados se dediquen a hacer fotos. Benito les da un motivo para guardar el móvil: se acerca, toca lo que les gusta y los anima a cantar. La clastra deja de ser un decorado y pasa a ser vuestra pista de baile.',
      testimonialsTitle: 'Opiniones de parejas y clientes',
      testimonialsDescription: 'Palabras de quienes lo contrataron y volverían a hacerlo.',
      testimonials: [
        {
          name: 'Rafael Valero Agullo',
          role: 'Evento',
          quote:
            'Benito, se metió a la gente en el bolsillo, muy bien su actuación, consiguió lo que yo buscaba, y me sorprendió que lo tenía todo estudiado […] Lo contrataré muchas veces más, Benito, sigue así y llegarás lejos',
          avatar: 'rafael-valero-agullo',
        },
        {
          name: 'Stephanie',
          role: 'Despedida en Alicante',
          quote:
            'We are so happy we booked Benito for my friend\'s hen-do party! He brought all the energy and added to the party :) Highly recommend booking him, we definitely will again!!',
        },
        {
          name: 'maria semitiel martinez',
          role: 'Boda en Blanca',
          quote:
            'Un gran profesional muy recomendado, en mi boda nos tocó en la iglesia y lo hizo muy bonito, a todo el mundo le encantó lo fino y emocionante que quedó. Lo volvería a contratar !! Gracias Benito!!',
        },
      ],
      addGeneralTestimonials: false,
      repertoire: {
        intro:
          'Vuestra boda, vuestras canciones. Si buscáis un sonido de isla, luminoso y con baile, os propongo esto.',
        moments: [
          {
            title: 'Ceremonia',
            description: 'Melodías llenas de luz, como Sky Full of Stars o La vie en rose.',
          },
          {
            title: 'Brindis en la clastra',
            description: 'Bossa nova con calma, como Triste o Garota de Ipanema.',
          },
          {
            title: 'Noche',
            description: 'Pop y electrónica para bailar, como Payphone o Infinity.',
          },
        ],
        closing: 'Contadme cómo imagináis la noche y os envío el repertorio al completo.',
      },
      videos: [
        {
          id: 'DfFzMcPtOeK',
          title: 'Salida de los novios con saxo',
          description: 'El primer paseo de casados, con música en directo.',
        },
        {
          id: 'Js7y7iF2bOQ',
          title: 'Saxo para animar el cóctel',
          description: 'Un cóctel con el saxo moviéndose de grupo en grupo.',
        },
        {
          id: '0Jxvc0mYRXI',
          title: 'Show de saxo en la barra libre',
          description: 'El saxo toma la pista y nadie se queda mirando.',
        },
      ],
    },
  },
  'saxofonista-para-bodas-en-sevilla': {
    serviceContext:
      'Sevilla es una ciudad donde muchas bodas se celebran en haciendas, fincas y espacios con mucha personalidad, y donde la música suele tener un papel muy marcado en la ceremonia, el aperitivo y la fiesta. En este contexto, el saxo puede combinar emoción, elegancia y fuerza final.',
    logisticsAngle:
        'En Sevilla suelen ser importantes las haciendas, las bodas grandes, los organizadores y una muy buena coordinación para que cada bloque del día entre con fuerza.',
    musicAngle:
      'En Sevilla propongo una combinación de elegancia al principio y mucha energía en la fiesta, con especial peso en entrada al banquete y barra libre.',
    bookingAngle:
      'Para bodas en Sevilla ayuda mucho definir si queréis más protagonismo en cóctel, banquete o fiesta final y qué tipo de montaje necesita el espacio.',
    venueStyle: 'haciendas, hoteles, fincas y espacios de boda de Sevilla',
    proofHighlights: [
      'Servicio muy adaptado a bodas andaluzas, haciendas y celebraciones premium en Sevilla.',
      'Cobertura habitual en Sevilla, Dos Hermanas, Alcalá de Guadaíra y Carmona.',
      'Muy buena respuesta en bodas grandes donde el saxo acompaña ceremonia, aperitivo y una fiesta con mucha energía.',
    ],
    faqVariants: {
      price:
        'En Sevilla el presupuesto suele depender del tipo de hacienda, finca u hotel, de los bloques de actuación y del peso que vaya a tener la fiesta dentro de la boda.',
      fit:
        'Sí. En Sevilla el saxo encaja muy bien cuando buscáis elegancia en ceremonia y cóctel, pero también una entrada al banquete o una barra libre con mucha energía.',
      travel:
        'Sí. Me desplazo a bodas en Sevilla y alrededores, incluyendo Dos Hermanas, Alcalá de Guadaíra y Carmona, adaptando la propuesta al espacio y al horario real del evento.',
      timing:
        'En Sevilla conviene mirar disponibilidad con tiempo, sobre todo en junio, septiembre y octubre, que son los meses con más bodas.',
      personalization:
        'Sí. El repertorio se ajusta al tono de la boda, desde momentos más elegantes y emotivos hasta una fiesta muy animada junto a DJ.',
    },
    content: {
      trustPoints: [
        'Disponible para bodas en Sevilla y zonas cercanas como Dos Hermanas, Bollullos de la Mitación y Carmona.',
        'En Sevilla he tocado en una boda en la Hacienda de Torrequemada, en Bollullos de la Mitación, además de otros eventos en la ciudad.',
        'En una hacienda se pasa del patio al salón con más de cien invitados. Llevo sonido para los dos espacios y la música no se queda atrás en el cambio.',
      ],
      bio: [
        'En Sevilla ha puesto música al cóctel de una boda en la Hacienda de Torrequemada, en Bollullos de la Mitación; a una comida de empresa en El 29, frente a la Plaza de España, y a la inauguración de una tienda en la ciudad, además de otros eventos por toda España.',
      ],
      venues: [
        'Hacienda de Torrequemada, Bollullos de la Mitación',
        'El 29, Sevilla',
      ],
      serviceDescription:
        'La hacienda marca el estilo de muchas bodas en Sevilla: patios antiguos, aperitivo de pie, un gran salón y unos 150 invitados de media. Benito lleva el saxo por todo ese recorrido, con elegancia en el patio y con fuerza cuando se abre la barra libre.',
      moments: [
        'En la capilla, en la iglesia o en el patio. El saxo entra con melodías limpias, que llenan el espacio sin tapar las palabras de nadie.',
        'El aperitivo se toma de pie y el patio se llena de conversaciones. Benito empieza con boleros y ritmos suaves, se acerca a cada grupo y saca las primeras palmas.',
        'Hay salones de hacienda para 400 y hasta 600 personas. La pareja entra con su canción en directo y el saxo recorre las mesas para que la fiesta llegue también a la última.',
        'Con la barra libre dentro del menú, la pista es el gran final. Benito toca sobre la sesión del DJ y mezcla latino, pop y house entre los invitados.',
      ],
      extrasIntro:
        'Un patio antiguo, un salón enorme y muchos invitados: una hacienda pide un músico que se acerque. El saxo recorre los dos espacios, elegante en el aperitivo y festivo al final.',
      extras: [
        'Repertorio que va del bolero del aperitivo al latino y el house de la pista.',
        'Coordinación previa con la hacienda, el DJ y, si lo hay, el coro o grupo flamenco, para que cada uno tenga su momento.',
        'Equipo de sonido de hasta 2400W incluido en el precio, con potencia para salones de varios cientos de personas.',
        'Formato según la época: en octubre el patio todavía invita a tocar fuera; en junio, con 32 grados de máxima media, se busca la sombra.',
      ],
      answerBlockIntro:
        'Una hacienda ya impresiona sola. Benito pone lo que falta: cercanía, emoción y una pista con ganas.',
      offer:
        'Saxo en directo para uno o varios momentos de la boda, solo con bases o junto al DJ. Se desplaza a la capital y a pueblos como Dos Hermanas, a 16 km; Bollullos de la Mitación, a 21, o Carmona, a 34, con todo su equipo.',
      transform:
        'Quien se casa en una hacienda quiere una boda con clase y también con fiesta. Benito cuida las dos cosas: suena elegante mientras se brinda en el patio, lee a los invitados y va subiendo el ritmo hasta que el salón entero canta con él.',
      testimonialsTitle: 'Opiniones de parejas y clientes',
      testimonialsDescription:
        'Lo que cuentan quienes ya han tenido el saxo de Benito en su boda o fiesta.',
      testimonials: [],
      addGeneralTestimonials: true,
      repertoire: {
        intro:
          'Vosotros elegís la música. Aquí va una idea para una boda de hacienda, con patio, brindis y baile.',
        moments: [
          {
            title: 'Ceremonia',
            description: 'Melodías solemnes y dulces, como Ave María o La vie en rose.',
          },
          {
            title: 'Aperitivo en el patio',
            description: 'Boleros que todos tararean, como Sabor a Mí o Bésame Mucho.',
          },
          {
            title: 'Salón y barra libre',
            description: 'Ritmo latino para no sentarse, como La Morocha o Baila Conmigo.',
          },
        ],
        closing:
          '¿Tenéis otra canción en mente? Escribidme y os paso el repertorio completo.',
      },
      videos: [
        {
          id: 'Js7y7iF2bOQ',
          title: 'Saxo para animar el cóctel',
          description: 'Saxo entre los invitados durante el cóctel, muy cerca de cada grupo.',
        },
        {
          id: 'YO1pAy9YYA4',
          title: 'Servilletas al aire en el banquete',
          description: 'El salón en pie y las servilletas girando en pleno banquete.',
        },
        {
          id: 'DXUuknxMexA',
          title: 'La fiesta no para',
          description: 'Saxo en directo con la fiesta ya en marcha.',
        },
      ],
    },
  },
  'saxofonista-para-bodas-en-valencia': {
    serviceContext:
      'Valencia es una ciudad mediterránea con bodas en fincas, hoteles y espacios urbanos donde el cóctel, los cambios de ambiente y la transición hacia la fiesta suelen estar muy trabajados. En este tipo de celebraciones la música tiene que ayudar a unir elegancia, dinamismo y buen ritmo durante todo el día.',
    logisticsAngle:
        'En Valencia suelen pesar mucho las fincas mediterráneas, los espacios de ciudad, el ritmo del cóctel y la coordinación técnica con DJs y organizadores.',
    musicAngle:
      'En Valencia encaja muy bien una propuesta mediterránea con un cóctel fluido y una fiesta final muy dinámica para que el saxo tenga recorrido durante todo el día.',
    bookingAngle:
      'Cuando la boda es en Valencia, ayuda mucho definir tipo de espacio, bloques de actuación y si la fiesta va a tener un papel muy protagonista.',
      venueStyle: 'fincas, hoteles, espacios urbanos y espacios de boda de Valencia',
    proofHighlights: [
      'Formato muy adaptado a bodas mediterráneas y celebraciones con ritmo en Valencia.',
      'Cobertura habitual en Valencia, Paterna, Torrent y Sagunto.',
        'Buena coordinación con organizadores, espacios y DJs para que el saxo acompañe desde ceremonia hasta barra libre.',
    ],
    faqVariants: {
      price:
        'En Valencia el presupuesto depende del tipo de finca u hotel, del número de bloques de actuación y de si queréis reforzar más el cóctel, el banquete o la fiesta.',
      fit:
        'Sí. En Valencia el saxo encaja muy bien cuando buscáis una boda con elegancia al principio, un cóctel con ritmo y una barra libre con mucha vida.',
      travel:
          'Sí. Trabajo bodas en Valencia y zonas cercanas como Paterna, Torrent y Sagunto, coordinando montaje, tiempos y necesidades del espacio.',
      timing:
          'En Valencia conviene reservar con margen, especialmente en fechas de alta demanda y en bodas donde participan varios proveedores y organizadores.',
      personalization:
        'Sí. El repertorio y el formato se adaptan muy bien a bodas mediterráneas, espacios con varios ambientes y celebraciones que mezclan elegancia y fiesta.',
    },
    content: {
      trustPoints: [
        'Disponible para bodas en Valencia capital, la huerta y las comarcas, de Sagunto a Gandia, y en pueblos como L’Olleria o Godelleta.',
        'En la provincia he tocado en una boda en Jardines La Cartuja, en El Puig, y en celebraciones en L’Olleria y en Godelleta, además de otros eventos por toda España.',
        'Algunos espacios valencianos trabajan con su propia música. Hablo antes con ellos y con vuestro DJ para que el saxo sume y no choque con nadie.',
      ],
      bio: [
        'En la provincia de Valencia ha tocado en una boda en Jardines La Cartuja, en El Puig; en L’Olleria, donde los amigos de los novios acabaron cantando y saltando con él, y en Godelleta, con todo el grupo bailando en una villa, además de otros eventos por toda España.',
      ],
      venues: ['Jardines La Cartuja, El Puig'],
      serviceDescription:
        'Una alquería entre naranjos, una masía donde los invitados se quedan a dormir o un edificio de la Ciudad de las Artes: en Valencia cabe una boda muy vuestra, con unos 128 invitados de media en las fincas. El saxo la llena de vida desde el aperitivo.',
      moments: [
        'Entre naranjos o en el jardín de una masía, sin grandes montajes. El saxo suena cerca y las palabras siguen siendo lo importante.',
        'En L’Olleria el cóctel ya parecía el final de la fiesta, y lo dijeron hasta los del vídeo. Boleros y pop para abrir boca, y los amigos saltando antes de sentarse a comer.',
        'Un porche acristalado o una sala con dos alturas dan mucho juego. Benito puede entrar por donde nadie lo espera y dejar a los novios en el centro de todas las miradas.',
        'Dance y latino con saxo, dentro de la sesión del DJ y sin robarle el sitio. Si os quedáis a dormir en la masía, la última canción no tiene que ser una despedida.',
      ],
      extrasIntro:
        'Alquería, masía o edificio moderno: cada sitio le da a la boda un carácter propio. El saxo se adapta al lugar y consigue que el aperitivo ya tenga aire de fiesta.',
      extras: [
        'Repertorio de boleros y pop para el aperitivo, y de latino y dance para el baile.',
        'Coordinación previa con el espacio y con el DJ de la casa, si lo hay, para cerrar pronto cuándo entra el saxo.',
        'Equipo de sonido de hasta 2400W incluido en el precio, tanto para un huerto al aire libre como para una sala grande.',
        'Formato según la época: octubre es el mes con más bodas y todavía se está bien en el jardín; y si septiembre se pone gris, el saxo se pasa al porche.',
      ],
      answerBlockIntro:
        'Hay cócteles en los que se charla y cócteles en los que se salta. Con Benito podéis tener los dos en la misma hora.',
      offer:
        'Podéis reservar solo el cóctel, sumar la ceremonia o tenerlo hasta la fiesta. Viaja con su equipo a Sagunto, a 28 km de la capital; a Godelleta, a 36; a Gandia, a 70, y a L’Olleria, a unos 75.',
      transform:
        'En L’Olleria los novios no miraron el cóctel desde lejos: bailaron sin parar en medio de sus amigos. Eso es lo que Benito busca en vuestra boda. Se acerca a los más tímidos, da pie a los más lanzados y consigue que la fiesta arranque mucho antes de lo previsto.',
      testimonialsTitle: 'Opiniones de parejas y clientes',
      testimonialsDescription:
        'Las dos primeras son de la provincia: una boda en L’Olleria y una despedida en Godelleta. Las demás, de otras bodas y eventos.',
      testimonials: [
        {
          name: 'Àngel Garcia Fuster',
          role: 'Boda en L’Olleria',
          quote:
            'la actuación que hizo maravillo a todos: mis amigos cantaron y saltaron con el, los del vídeo me dijeron que flipaban con el ambiente que había, que parecía ya de fiesta final, y nosotros los novios bailamos y perreamos sin parar. Increíble es poco, este tío vale mucho la pena, y ha sido sin duda uno de les mejores momentos de mi boda.',
        },
        {
          name: 'Chloe Harris',
          role: 'Despedida en Godelleta',
          quote:
            'Benito was FANTASTIC! He performed at our Villa for my best friend’s hen do and he really brought the party vibes - he had us all up dancing and really made it so special! Thank you Benito - what a legend!',
          avatar: 'chloe-harris',
        },
      ],
      addGeneralTestimonials: true,
      repertoire: {
        intro:
          'Las canciones las ponéis vosotros. Entre naranjos y con amigos con ganas de saltar, esta combinación tiene mucho sentido.',
        moments: [
          {
            title: 'Ceremonia en el jardín',
            description:
              'Melodías que ponen la piel de gallina, como For the Love of a Princess o A Thousand Years.',
          },
          {
            title: 'Aperitivo',
            description: 'Boleros para cantar en grupo, como La mentira o Si tú me dices ven.',
          },
          {
            title: 'A saltar',
            description: 'Subidón con acento latino y electrónico, como La Morocha o Levels.',
          },
        ],
        closing: 'Pedidme la lista larga y elegid con calma.',
      },
      videos: [
        {
          id: 'Ddl7Zv5NK-K',
          title: 'Conga del cóctel al banquete',
          description: 'Con Paquito el Chocolatero, el paseo al salón es otra fiesta.',
        },
        {
          id: 'OgdHranFOTE',
          title: 'Si antes te hubiera conocido',
          description: 'Karol G, un saxo y muchas manos arriba.',
        },
        {
          id: 'xc1HRWgJVI4',
          title: 'Será porque te amo, remix',
          description: 'De los que hacen saltar a la mesa de los amigos.',
        },
      ],
    },
  },
  'saxofonista-para-bodas-en-valladolid': {
    serviceContext:
      'Valladolid reúne bodas en fincas, hoteles y espacios más tranquilos. En estas celebraciones, el directo puede acompañar el aperitivo y ganar presencia poco a poco hacia la fiesta.',
    logisticsAngle:
      'En Valladolid suelen importar mucho la finura del cóctel, la facilidad de montaje en fincas y la flexibilidad para adaptarse al ritmo real del evento.',
    musicAngle:
      'En Valladolid propongo acompañar con elegancia el día y ganar intensidad cuando llega la entrada al banquete o la fiesta.',
    bookingAngle:
      'En bodas de Valladolid conviene definir pronto si el servicio estará más centrado en aperitivo, banquete, fiesta o una combinación de varios bloques.',
    venueStyle: 'fincas, hoteles y espacios de boda de Valladolid',
    proofHighlights: [
      'Propuesta equilibrada para bodas en Valladolid donde se busca elegancia, cercanía y un final de fiesta con más ritmo.',
      'Cobertura habitual en Valladolid, Tordesillas, Medina del Campo y Arroyo de la Encomienda.',
        'Muy buena adaptación a fincas cercanas, organizadores y bodas donde el saxo acompaña varios momentos del día.',
    ],
    content: {
      bookingAnswer:
        'En Valladolid conviene consultar disponibilidad cuanto antes, sobre todo para junio, septiembre y julio, los meses con más bodas.',
      trustPoints: [
        'Disponible para bodas en Valladolid capital y en pueblos como Simancas, Valoria la Buena o Peñafiel.',
        'Saxofonista con más de 300 bodas y eventos a sus espaldas y un directo que cabe igual en una bodega que en un jardín.',
        'Aquí las noches refrescan hasta en junio, con mínimas de unos 12 grados. Empiezo fuera, junto a vosotros, y guardo lo más movido para cuando la fiesta entra a cubierto.',
      ],
      bio: [
        'Toca solo con bases, junto a DJ o con saxo con leds, y adapta el sonido a cada momento, desde un cóctel tranquilo con jazz y bossa nova hasta una pista llena.',
      ],
      venues: [],
      serviceDescription:
        'Valladolid es tierra de vino, y eso se nota en sus bodas: cócteles a unos metros de las viñas, salas de barricas y mesas donde se come muy bien. El saxo acompaña ese ritmo pausado, copa en mano, y despierta la fiesta cuando toca.',
      moments: [
        'Entre viñas o en una capilla, un saxo solo basta para llenar el silencio. Benito toca con calma las canciones que cuentan vuestra historia.',
        'Pinchos de lechazo, queso, jamón y un buen vino piden una música que se saboree. Jazz y bossa nova al principio, y algo más de picardía cuando se vacían las primeras botellas.',
        'La comida es protagonista y el saxo sabe esperar. Aparece en la entrada de los novios y regresa con el postre, para pasar de la sobremesa al baile.',
        'Una bodega o un antiguo palomar pueden ser la mejor pista. Pop español y dance con saxo en directo, y fuerzas repuestas cuando llega la recena.',
      ],
      extrasIntro:
        'En una boda entre viñas se come bien, se brinda con calma y se baila cuando refresca. El saxo sigue ese orden: primero acompaña la copa y la conversación, y luego levanta la pista.',
      extras: [
        'Repertorio de jazz y bossa nova para el vino, y de pop y dance para la noche.',
        'Coordinación previa con la bodega o la finca, el DJ y la cocina, para no pisar los platos con la música.',
        'Equipo de sonido de hasta 2400W incluido en el precio, con volumen a medida de una sala de barricas o de un jardín.',
        'Formato según la época: en julio, tarde larga en el jardín; en otoño, más saxo dentro, cerca de las barricas.',
      ],
      answerBlockIntro:
        'Una boda con buen vino se disfruta sin prisa. Benito toca para acompañar esa conversación y sabe cuándo es la hora de bailar.',
      offer:
        'Saxo para el aperitivo, para la entrada, para la fiesta o para todo el día. Llega con su equipo completo a Simancas, a 14 km de la capital, y también a Valoria la Buena, a 28, o a Peñafiel, a casi 60.',
      transform:
        'Las parejas que eligen una bodega buscan calidez, y el saxo suena justo así. Benito crea un ambiente cercano con melodías que invitan a brindar, observa a los invitados y, cuando la noche se pone fresca, los junta a todos a bailar bajo techo.',
      testimonialsTitle: 'Opiniones de parejas y clientes',
      testimonialsDescription:
        'Palabras de quienes han contado con Benito en bodas, cumpleaños y fiestas.',
      testimonials: [
        {
          name: 'Clara Sánchez',
          role: 'Cumpleaños',
          quote:
            'Benito toca de maravilla, es divertido y anima a todos fenomenal. Gracias por amenizar mi cumpleaños!!',
        },
      ],
      addGeneralTestimonials: true,
      repertoire: {
        intro:
          'Las canciones son cosa vuestra. Por si os ayuda, esto encaja con una boda entre viñas, con buena mesa y noche fresca.',
        moments: [
          {
            title: 'Ceremonia',
            description: 'Melodías de película, como For the Love of a Princess o The Moment.',
          },
          {
            title: 'Cóctel con vino',
            description: 'Jazz y bossa para brindar, como Autumn Leaves o Wave.',
          },
          {
            title: 'Fiesta bajo techo',
            description: 'Pop y dance para entrar en calor, como El fin del mundo o Wake Me Up.',
          },
        ],
        closing:
          'Pedidme el repertorio entero o proponed vuestra canción: la preparamos juntos.',
      },
      videos: [
        {
          id: 'Ajuzs8lrC-M',
          title: 'Todos a bailar en el cóctel',
          description: 'Un cóctel que acaba en baile, con invitados de todas las edades.',
        },
        {
          id: 'Ddl7Zv5NK-K',
          title: 'Conga del cóctel al banquete',
          description: 'Paquito el Chocolatero, una conga y todos camino del salón.',
        },
        {
          id: 'YO1pAy9YYA4',
          title: 'Servilletas al aire en el banquete',
          description: 'El momento en que el banquete se pone de pie.',
        },
      ],
    },
  },
  'saxofonista-para-bodas-en-zaragoza': {
    serviceContext:
      'Zaragoza mezcla bodas urbanas y celebraciones en finca donde suele importar mucho que la música acompañe bien desde el cóctel hasta la fiesta final. En este tipo de eventos, el directo puede arrancar elegante y terminar con más energía cuando el ambiente lo pide.',
    logisticsAngle:
      'En Zaragoza suelen tener peso los espacios urbanos, las fincas y la necesidad de que el servicio se integre bien en cóctel, cena y fiesta.',
    musicAngle:
      'En Zaragoza propongo empezar con un tono elegante y terminar con una parte más potente para barra libre o Saxo + DJ.',
    bookingAngle:
      'Para bodas en Zaragoza ayuda mucho concretar fecha, espacio, si habrá DJ y qué momento queréis reforzar más con el directo.',
    venueStyle: 'fincas, hoteles y espacios de boda de Zaragoza',
    proofHighlights: [
      'Servicio orientado a bodas urbanas y de finca en Zaragoza con un final de fiesta muy trabajado.',
      'Cobertura habitual en Zaragoza, Utebo, Cuarte de Huerva y La Muela.',
        'Buena coordinación con espacios y DJs cuando el saxo acompaña varias fases del día.',
    ],
    content: {
      bookingAnswer:
        'En Zaragoza conviene consultar disponibilidad cuanto antes, sobre todo para septiembre, el mes con más bodas, y para junio y mayo.',
      trustPoints: [
        'Disponible para bodas en Zaragoza y su provincia, con Cuarte de Huerva, Pedrola o Calatayud entre las zonas a las que me desplazo.',
        'En Zaragoza he tocado en una cena de empresa en El Cachirulo y en la verbena del vermú de Valareña, además de otros eventos por toda España.',
        'Junio trae unos cuatro días de tormenta de media. Si el cóctel pasa del jardín al porche, el saxo se muda con vosotros y sigue sonando.',
      ],
      bio: [
        'En la provincia de Zaragoza ha animado la verbena del vermú en Valareña, un pueblo de Ejea de los Caballeros, y una cena de empresa en el restaurante El Cachirulo, en la capital, además de otros eventos por toda España.',
      ],
      venues: [
        'El Cachirulo, Zaragoza',
      ],
      serviceDescription:
        'En Zaragoza hay cócteles junto a un lago, bajo un porche o en los jardines de un palacio, y bodas donde una jota despide a los novios a la salida. El saxo toma el relevo de esa emoción y la lleva hasta la pista, con unos 125 invitados de media en las fincas.',
      moments: [
        'Si habrá jota a la salida, el saxo puede acompañar la entrada y las firmas con un sonido más íntimo. Así cada música tiene su sitio y su fuerza.',
        'Jamón de Teruel, bocados de ternasco y una copa en la terraza. Benito acompaña ese rato con swing y clásicos conocidos, y va buscando a los que primero mueven los pies.',
        'Para la entrada, un tema que se cante desde la primera nota. Después, una vuelta entre las mesas para que abuelos y amigos acaben dando palmas juntos.',
        'En algunas fincas la discomóvil ya viene en el menú. El saxo se suma a ella y convierte una sesión grabada en un directo, con dance que todos corean.',
      ],
      extrasIntro:
        'Aquí una jota puede emocionar a todos a la salida y una discomóvil cerrar la noche. El saxo encaja entre la tradición y la fiesta, y suma en las dos.',
      extras: [
        'Repertorio de swing para la terraza y de dance de siempre para la discomóvil.',
        'Coordinación previa con la finca, porque algunas trabajan con su propia música, y con el grupo de jota si lo hay.',
        'Equipo de sonido de hasta 2400W incluido en el precio, listo para jardín, porche o salón.',
        'Formato según la época: septiembre, el mes con más bodas, da para cóctel al aire libre; en primavera conviene tener el porche a mano.',
      ],
      answerBlockIntro:
        'Habrá emoción en la ceremonia y ganas de fiesta después. Benito sabe tocar para las dos y pasar de una a otra sin cortar el ambiente.',
      offer:
        'Música en directo para el momento que más os importe o para el día entero. El equipo viaja con él, tanto si os casáis en Cuarte de Huerva, a 10 km de la capital, como en Pedrola, a 35, o en Calatayud, a unos 80.',
      transform:
        'En la verbena de Valareña tocó a la hora del vermú, y una boda aquí también puede juntar tradición y fiesta en el mismo día. El saxo es el puente: emociona a los mayores con una melodía que conocen, provoca a los jóvenes con un remix y termina con las dos generaciones en la misma canción.',
      testimonialsTitle: 'Opiniones de parejas y clientes',
      testimonialsDescription:
        'Experiencias reales de parejas y clientes que ya han bailado con su saxo.',
      testimonials: [],
      addGeneralTestimonials: true,
      repertoire: {
        intro:
          'La última palabra sobre las canciones es vuestra. Esta es una propuesta para una boda con tradición, terraza y discomóvil.',
        moments: [
          {
            title: 'Ceremonia',
            description: 'Temas serenos y con alma, como Hallelujah o Stand by Me.',
          },
          {
            title: 'Cóctel en la terraza',
            description:
              'Swing y clásicos con descaro, como Hit the Road Jack o Careless Whisper.',
          },
          {
            title: 'Pista',
            description:
              'Dance para saltar todos a la vez, como Freed From Desire o Stereo Love.',
          },
        ],
        closing:
          'Si queréis ver todos los temas, pedídmelos por WhatsApp y los repasamos.',
      },
      videos: [
        {
          id: 'DfFzMcPtOeK',
          title: 'Salida de los novios con saxo',
          description: 'La salida de los novios acompañada por el saxo en directo.',
        },
        {
          id: 'Ajuzs8lrC-M',
          title: 'Todos a bailar en el cóctel',
          description: 'Invitados de todas las edades bailando antes de sentarse a comer.',
        },
        {
          id: 'xc1HRWgJVI4',
          title: 'Será porque te amo, remix',
          description: 'Un clásico que cantan padres e hijos, en versión para la pista.',
        },
      ],
    },
  },
};

export const allLocations = seeds
  .map(createLocation)
  .map((location) => ({
    ...location,
    ...(locationOverrides[location.slug] ?? {}),
  }));

export const launchedLocations = allLocations.filter(
  (location) => location.rolloutPhase <= ACTIVE_ROLLOUT_PHASE,
);

// ponytail: build-time guard so an unlaunched relatedSlug never silently
// leaves a city page with fewer than two internal links.
const launchedSlugs = new Set(launchedLocations.map((location) => location.slug));
for (const location of launchedLocations) {
  const related = location.relatedSlugs.filter((slug) => launchedSlugs.has(slug));
  if (related.length < 2) {
    throw new Error(
      `${location.slug} has ${related.length} launched relatedSlugs (needs 2+): ${location.relatedSlugs.join(', ')}`,
    );
  }
}

export const getLocationBySlug = (slug: string) =>
  allLocations.find((location) => location.slug === slug);

export const getLaunchedLocations = () => launchedLocations;

export const getEnglishLocationName = (location: LocationEntry) => {
  const englishNames: Record<string, string> = {
    Almería: 'Almeria',
    Cádiz: 'Cadiz',
    Córdoba: 'Cordoba',
    Jaén: 'Jaen',
    Málaga: 'Malaga',
    Palma: 'Mallorca',
    Sevilla: 'Seville',
  };

  return englishNames[location.city] ?? location.city;
};

export const getEnglishLocationSlug = (location: LocationEntry) =>
  `saxophonist-${slugify(getEnglishLocationName(location))}`;

export const getLocationByEnglishSlug = (slug: string) =>
  allLocations.find((location) => getEnglishLocationSlug(location) === slug);
