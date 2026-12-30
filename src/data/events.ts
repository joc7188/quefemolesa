import type { OlesaEvent } from '../types/events';

export const EVENTS: OlesaEvent[] = [
  {
    id: 'ev-campament-melcior',
    slug: 'campament-rei-melcior-2026',
    eventType: 'multi_session',
    category: 'familia',
    ageRange: ['0-3', '4-8', '9-12', 'tots'],
    accessibilityTags: ['pmr'],
    priceType: 'free',
    priceLabel: { ca: 'Gratuït', es: 'Gratuito', en: 'Free' },
    posterAspect: 'portrait',
    featured: true,
    sourceName: "Ajuntament d'Olesa",
    sourceUrl: 'https://www.olesademontserrat.cat/agenda',
    translations: {
      ca: {
        title: 'Campament del Rei Melcior',
        summary: 'Els infants descobreixen com es preparen les comitives reials al pati de Cal Puigjaner.',
        description:
          "Aquesta proposta nadalenca permet als infants i famílies d'Olesa descobrir com es preparen les comitives per rebre els Reis d'Orient, lliurar la carta als patges i gaudir d'un espai màgic al pati de Cal Puigjaner.",
      },
      es: {
        title: 'Campament del Rei Melcior',
        summary: 'Los niños descubren cómo se preparan las comitivas reales en el patio de Cal Puigjaner.',
        description:
          'Esta propuesta navideña permite a niños y familias de Olesa descubrir cómo se preparan las comitivas para recibir a los Reyes Magos, entregar la carta a los pajes y disfrutar de un espacio mágico en el patio de Cal Puigjaner.',
      },
      en: {
        title: 'Campament del Rei Melcior (Royal Camp)',
        summary: 'Children discover how the Three Kings’ retinue prepares at the Cal Puigjaner courtyard.',
        description:
          'This Christmas experience lets families in Olesa see how the royal pages prepare for the Three Kings, hand in wish letters, and enjoy a magical atmosphere in the historic Cal Puigjaner courtyard.',
      },
    },
    sessions: [
      {
        id: 'ses-campament-1',
        venueId: 'cal-puigjaner',
        rainPlanVenue: 'Interior de Cal Puigjaner',
        startAt: '2026-12-30T17:00:00+01:00',
        endAt: '2026-12-30T21:00:00+01:00',
        status: 'scheduled',
      },
      {
        id: 'ses-campament-2',
        venueId: 'cal-puigjaner',
        rainPlanVenue: 'Interior de Cal Puigjaner',
        startAt: '2027-01-02T17:00:00+01:00',
        endAt: '2027-01-02T21:00:00+01:00',
        status: 'scheduled',
      },
      {
        id: 'ses-campament-3',
        venueId: 'cal-puigjaner',
        rainPlanVenue: 'Interior de Cal Puigjaner',
        startAt: '2027-01-03T17:00:00+01:00',
        endAt: '2027-01-03T21:00:00+01:00',
        status: 'scheduled',
      },
    ],
  },
  {
    id: 'ev-home-nassos',
    slug: 'arribada-home-dels-nassos-2026',
    eventType: 'single',
    category: 'cultura',
    ageRange: ['4-8', '9-12', 'tots'],
    accessibilityTags: ['pmr'],
    priceType: 'free',
    priceLabel: { ca: 'Gratuït', es: 'Gratuito', en: 'Free' },
    posterAspect: 'landscape',
    sourceName: "Ajuntament d'Olesa",
    sourceUrl: 'https://www.olesademontserrat.cat/agenda',
    translations: {
      ca: {
        title: "Arribada de l'Home dels Nassos",
        summary: 'Cercavila tradicional de Cap d’Any pels carrers del centre amb animació infantil.',
        description:
          "Com cada 31 de desembre, l'Home dels Nassos arriba a Olesa amb tants nassos com dies li queden a l'any. Cercavila festiva amb sortida des de la Plaça de Fèlix Figueras i Aragay.",
      },
      es: {
        title: "Arribada de l'Home dels Nassos",
        summary: 'Pasacalles tradicional de Fin de Año por las calles del centro con animación infantil.',
        description:
          "Como cada 31 de diciembre, l'Home dels Nassos llega a Olesa con tantas narices como días le quedan al año. Pasacalles festivo con salida desde la Plaça de Fèlix Figueras i Aragay.",
      },
      en: {
        title: "Arribada de l'Home dels Nassos (New Year's Eve Parade)",
        summary: 'Traditional Catalan New Year’s Eve street parade through central Olesa.',
        description:
          "Every December 31, the mythical Home dels Nassos—who has as many noses as days left in the year—parades through Olesa starting at Plaça de Fèlix Figueras i Aragay.",
      },
    },
    sessions: [
      {
        id: 'ses-nassos-1',
        venueId: 'placa-felix-figueras',
        rainPlanVenue: 'Porxos de la Plaça Nova',
        startAt: '2026-12-31T11:30:00+01:00',
        endAt: '2026-12-31T13:30:00+01:00',
        status: 'scheduled',
      },
    ],
  },
  {
    id: 'ev-pastorets-casal',
    slug: 'els-pastorets-teatre-el-casal-2026',
    seriesId: 'nadal-olesa-2026',
    eventType: 'multi_session',
    category: 'teatre',
    ageRange: ['4-8', '9-12', 'adults', 'tots'],
    accessibilityTags: ['pmr'],
    priceType: 'paid',
    priceLabel: { ca: 'Des de 10 €', es: 'Desde 10 €', en: 'From €10' },
    posterAspect: 'portrait',
    featured: true,
    sourceName: "El Casal d'Olesa",
    sourceUrl: 'https://casalolesa.cat/',
    translations: {
      ca: {
        title: 'Els Pastorets al Teatre El Casal',
        summary: 'El clàssic nadalenc d’Olesa amb música en directe, humor i posada en escena familiar.',
        description:
          "Representació tradicional d'Els Pastorets a càrrec del grup teatral d'El Casal d'Olesa. Una cita imprescindible de les festes amb diverses funcions entre desembre i gener.",
      },
      es: {
        title: 'Els Pastorets en el Teatre El Casal',
        summary: 'El clásico navideño de Olesa con música en directo, humor y puesta en escena familiar.',
        description:
          "Representación tradicional de Els Pastorets a cargo del grupo teatral de El Casal d'Olesa. Una cita imprescindible de las fiestas con varias funciones entre diciembre y enero.",
      },
      en: {
        title: 'Els Pastorets at Teatre El Casal',
        summary: 'Olesa’s classic Catalan Christmas folk play with live music and family humor.',
        description:
          "Traditional staging of Els Pastorets performed by El Casal d'Olesa theatre company, featuring multiple afternoon performances in December and January.",
      },
    },
    sessions: [
      {
        id: 'ses-pastorets-1',
        venueId: 'teatre-el-casal',
        startAt: '2027-01-03T18:30:00+01:00',
        endAt: '2027-01-03T20:45:00+01:00',
        ticketUrl: 'https://casalolesa.cat/',
        status: 'last_tickets',
        statusReason: {
          ca: 'Queden menys de 25 localitats',
          es: 'Quedan menos de 25 localidades',
          en: 'Fewer than 25 seats left',
        },
      },
      {
        id: 'ses-pastorets-2',
        venueId: 'teatre-el-casal',
        startAt: '2027-01-06T18:30:00+01:00',
        endAt: '2027-01-06T20:45:00+01:00',
        ticketUrl: 'https://casalolesa.cat/',
        status: 'scheduled',
      },
      {
        id: 'ses-pastorets-3',
        venueId: 'teatre-el-casal',
        startAt: '2027-01-10T18:30:00+01:00',
        endAt: '2027-01-10T20:45:00+01:00',
        ticketUrl: 'https://casalolesa.cat/',
        status: 'scheduled',
      },
    ],
  },
  {
    id: 'ev-cursa-solidaria-reis',
    slug: 'cursa-solidaria-de-reis-olesa-2027',
    eventType: 'single',
    category: 'esports',
    ageRange: ['4-8', '9-12', 'joves', 'adults', 'tots'],
    accessibilityTags: ['pmr'],
    priceType: 'donation',
    priceLabel: { ca: 'Aportació solidària (5 €)', es: 'Aportación solidaria (5 €)', en: 'Charity entry (€5)' },
    posterAspect: 'landscape',
    featured: true,
    sourceName: "Club Atletisme Olesa / El Far",
    sourceUrl: 'https://www.olesademontserrat.cat/agenda',
    translations: {
      ca: {
        title: 'Cursa Solidària de Reis d’Olesa',
        summary: 'Proves per a totes les edats (5 km, 10 km i curses infantils) amb recollida solidària.',
        description:
          "Torna la Cursa Solidària de Reis amb sortida i arribada a la Pista d'Atletisme d'Olesa. Recorreguts adaptats per a infants, caminadors i corredors de 5k i 10k.",
      },
      es: {
        title: 'Cursa Solidària de Reis de Olesa',
        summary: 'Pruebas para todas las edades (5 km, 10 km y carreras infantiles) con recogida solidaria.',
        description:
          "Vuelve la Carrera Solidaria de Reyes con salida y meta en la Pista de Atletismo de Olesa. Recorridos adaptados para niños, caminantes y corredores de 5k y 10k.",
      },
      en: {
        title: 'Cursa Solidària de Reis (Three Kings Charity Run)',
        summary: '5k, 10k, and kids races for all ages starting from Olesa Athletics Track.',
        description:
          'Annual Three Kings charity running event in Olesa de Montserrat with distances for children, walkers, and 5k/10k runners.',
      },
    },
    sessions: [
      {
        id: 'ses-cursa-reis-1',
        venueId: 'pista-atletisme',
        startAt: '2027-01-03T09:30:00+01:00',
        endAt: '2027-01-03T13:00:00+01:00',
        registrationDeadline: '2027-01-01T23:59:00+01:00',
        ticketUrl: 'https://www.entrapolis.com/',
        status: 'scheduled',
      },
    ],
  },
  {
    id: 'ev-cavalcada-reis',
    slug: 'cavalcada-de-reis-olesa-2027',
    eventType: 'single',
    category: 'familia',
    ageRange: ['0-3', '4-8', '9-12', 'tots'],
    accessibilityTags: ['pmr', 'tea'],
    priceType: 'free',
    priceLabel: { ca: 'Gratuït', es: 'Gratuito', en: 'Free' },
    posterAspect: 'landscape',
    featured: true,
    sourceName: "Ajuntament d'Olesa",
    sourceUrl: 'https://www.olesademontserrat.cat/agenda',
    translations: {
      ca: {
        title: 'Cavalcada de Reis d’Olesa',
        summary: "Ses Majestats els Reis d'Orient recorren els carrers d'Olesa fins a la plaça de l'Ajuntament.",
        description:
          "Arribada de Melcior, Gaspar i Baltasar a Olesa de Montserrat amb carrosses, música, patges i tram tranquil sense estridències per a infants amb sensibilitat sensorial.",
      },
      es: {
        title: 'Cabalgata de Reyes de Olesa',
        summary: 'Sus Majestades los Reyes Magos recorren las calles de Olesa hasta la plaza del Ayuntamiento.',
        description:
          'Llegada de Melchor, Gaspar y Baltasar a Olesa de Montserrat con carrozas, música, pajes y tramo tranquilo sin estridencias para niños con sensibilidad sensorial.',
      },
      en: {
        title: 'Cavalcada de Reis (Three Kings Parade)',
        summary: 'Melchior, Gaspar, and Balthazar parade through Olesa to the Town Hall square.',
        description:
          'Olesa’s Three Kings parade featuring floats, live music, royal pages, and a designated sensory-friendly quiet zone along the route.',
      },
    },
    sessions: [
      {
        id: 'ses-cavalcada-1',
        venueId: 'placa-felix-figueras',
        startAt: '2027-01-05T18:00:00+01:00',
        endAt: '2027-01-05T21:00:00+01:00',
        status: 'scheduled',
      },
    ],
  },
  {
    id: 'ev-viatge-nuru',
    slug: 'el-viatge-de-la-nuru-casal-2027',
    eventType: 'single',
    category: 'teatre',
    ageRange: ['4-8', '9-12'],
    accessibilityTags: ['pmr'],
    priceType: 'paid',
    priceLabel: { ca: '8 €', es: '8 €', en: '€8' },
    posterAspect: 'portrait',
    sourceName: "El Casal d'Olesa / Culturaviva",
    sourceUrl: 'https://casalolesa.cat/',
    translations: {
      ca: {
        title: 'Teatre familiar: El viatge de la Nuru',
        summary: 'Espectacle visual i poètic per a tota la família al Teatre El Casal.',
        description:
          'Una aventura teatral plena de titelles, llums i música original sobre el valor de la curiositat i la natura.',
      },
      es: {
        title: 'Teatro familiar: El viatge de la Nuru',
        summary: 'Espectáculo visual y poético para toda la familia en el Teatre El Casal.',
        description:
          'Una aventura teatral llena de títeres, luces y música original sobre el valor de la curiosidad y la naturaleza.',
      },
      en: {
        title: 'Family Theatre: El viatge de la Nuru',
        summary: 'Visual puppetry and poetic family show at Teatre El Casal.',
        description:
          'A theatrical journey combining puppetry, lighting design, and original music celebrating curiosity and nature.',
      },
    },
    sessions: [
      {
        id: 'ses-nuru-1',
        venueId: 'teatre-el-casal',
        startAt: '2027-01-17T17:30:00+01:00',
        endAt: '2027-01-17T18:45:00+01:00',
        ticketUrl: 'https://casalolesa.cat/',
        status: 'scheduled',
      },
    ],
  },
  {
    id: 'ev-club-lectura-biblioteca',
    slug: 'club-lectura-biblioteca-santa-oliva-gen-2027',
    eventType: 'single',
    category: 'llibres',
    ageRange: ['adults', 'gent-gran'],
    accessibilityTags: ['pmr'],
    priceType: 'free',
    priceLabel: { ca: 'Gratuït (inscripció prèvia)', es: 'Gratuito (inscripción previa)', en: 'Free (registration required)' },
    posterAspect: 'square',
    sourceName: 'Biblioteca Santa Oliva',
    sourceUrl: 'https://bibliotecavirtual.diba.cat/ca/olesa-de-montserrat-biblioteca-santa-oliva',
    translations: {
      ca: {
        title: 'Club de Lectura: Veus del Llobregat',
        summary: 'Trobada mensual de lectura comentada a la Biblioteca Santa Oliva.',
        description:
          'Sessió oberta del club de lectura dinamitzada per l’equip de la Biblioteca Santa Oliva. Places limitades; cal reservar plaça abans del 19 de gener.',
      },
      es: {
        title: 'Club de Lectura: Veus del Llobregat',
        summary: 'Encuentro mensual de lectura comentada en la Biblioteca Santa Oliva.',
        description:
          'Sesión abierta del club de lectura dinamizada por el equipo de la Biblioteca Santa Oliva. Plazas limitadas; es necesario reservar plaza antes del 19 de enero.',
      },
      en: {
        title: 'Book Club: Veus del Llobregat',
        summary: 'Monthly guided reading discussion at Biblioteca Santa Oliva.',
        description:
          'Open book club session hosted by Biblioteca Santa Oliva staff. Limited capacity; free registration closes January 19.',
      },
    },
    sessions: [
      {
        id: 'ses-club-1',
        venueId: 'biblioteca-santa-oliva',
        startAt: '2027-01-21T18:30:00+01:00',
        endAt: '2027-01-21T20:00:00+01:00',
        registrationDeadline: '2027-01-19T20:00:00+01:00',
        ticketUrl: 'https://bibliotecavirtual.diba.cat/ca/olesa-de-montserrat-biblioteca-santa-oliva',
        status: 'scheduled',
      },
    ],
  },
  {
    id: 'ev-cinema-casal',
    slug: 'cinema-al-casal-gener-2027',
    eventType: 'single',
    category: 'cinema',
    ageRange: ['joves', 'adults', 'gent-gran'],
    accessibilityTags: ['pmr', 'lsc'],
    priceType: 'paid',
    priceLabel: { ca: '6 € (socis 4 €)', es: '6 € (socios 4 €)', en: '€6 (members €4)' },
    posterAspect: 'landscape',
    sourceName: "El Casal d'Olesa",
    sourceUrl: 'https://casalolesa.cat/',
    translations: {
      ca: {
        title: 'Cinema al Casal · Sessió darrer diumenge',
        summary: 'Projecció mensual de cinema d’autor i col·loqui en VOSE.',
        description:
          "Com cada darrer diumenge de mes, El Casal d'Olesa projecta una pel·lícula destacada de la temporada en versió original subtitulada.",
      },
      es: {
        title: 'Cinema al Casal · Sesión último domingo',
        summary: 'Proyección mensual de cine de autor y coloquio en VOSE.',
        description:
          "Como cada último domingo de mes, El Casal d'Olesa proyecta una película destacada de la temporada en versión original subtitulada.",
      },
      en: {
        title: 'Cinema al Casal · Last-Sunday Screening',
        summary: 'Monthly arthouse film screening with subtitles and discussion.',
        description:
          "Every last Sunday of the month, El Casal d'Olesa screens an acclaimed recent film in original version with subtitles.",
      },
    },
    sessions: [
      {
        id: 'ses-cinema-1',
        venueId: 'teatre-el-casal',
        startAt: '2027-01-31T18:00:00+01:00',
        endAt: '2027-01-31T20:15:00+01:00',
        ticketUrl: 'https://casalolesa.cat/',
        status: 'scheduled',
      },
    ],
  },
  {
    id: 'ev-la-passio-2027',
    slug: 'la-passio-dolesa-temporada-2027',
    seriesId: 'passio-2027',
    eventType: 'multi_session',
    category: 'teatre',
    ageRange: ['9-12', 'joves', 'adults', 'gent-gran', 'tots'],
    accessibilityTags: ['pmr', 'lsc'],
    priceType: 'paid',
    priceLabel: { ca: 'Des de 18 €', es: 'Desde 18 €', en: 'From €18' },
    posterAspect: 'landscape',
    featured: true,
    sourceName: "La Passió d'Olesa",
    sourceUrl: 'https://www.lapassio.cat/',
    translations: {
      ca: {
        title: "La Passió d'Olesa de Montserrat (Temporada 2027)",
        summary: 'Espectacle declarat Festa Tradicional d’Interès Nacional en un dels escenaris més grans d’Europa.',
        description:
          "Més de cinc segles d'història teatral a Olesa de Montserrat amb centenars d'actors en escena, música en directe i una posada en escena renovada.",
      },
      es: {
        title: "La Passió d'Olesa de Montserrat (Temporada 2027)",
        summary: 'Espectáculo declarado Fiesta Tradicional de Interés Nacional en uno de los escenarios más grandes de Europa.',
        description:
          'Más de cinco siglos de historia teatral en Olesa de Montserrat con cientos de actores en escena, música en directo y una puesta en escena renovada.',
      },
      en: {
        title: "La Passió d'Olesa de Montserrat (2027 Season)",
        summary: 'Iconic Passion play with hundreds of local actors on one of Europe’s largest stages.',
        description:
          'Over five centuries of theatrical tradition in Olesa de Montserrat, featuring live music and monumental stagecraft.',
      },
    },
    sessions: [
      {
        id: 'ses-passio-1',
        venueId: 'teatre-la-passio',
        startAt: '2027-02-06T20:00:00+01:00',
        endAt: '2027-02-06T23:00:00+01:00',
        ticketUrl: 'https://lapassio-olesa.koobin.cat/',
        status: 'scheduled',
      },
      {
        id: 'ses-passio-2',
        venueId: 'teatre-la-passio',
        startAt: '2027-03-14T11:00:00+01:00',
        endAt: '2027-03-14T14:00:00+01:00',
        ticketUrl: 'https://lapassio-olesa.koobin.cat/',
        status: 'scheduled',
      },
      {
        id: 'ses-passio-3',
        venueId: 'teatre-la-passio',
        startAt: '2027-03-21T11:00:00+01:00',
        endAt: '2027-03-21T14:00:00+01:00',
        ticketUrl: 'https://lapassio-olesa.koobin.cat/',
        status: 'scheduled',
      },
    ],
  },
  {
    id: 'ev-oli-trail-2027',
    slug: 'oli-trail-montserrat-2027',
    eventType: 'single',
    category: 'esports',
    ageRange: ['joves', 'adults'],
    accessibilityTags: [],
    priceType: 'paid',
    priceLabel: { ca: '18 € - 24 €', es: '18 € - 24 €', en: '€18 - €24' },
    posterAspect: 'portrait',
    sourceName: 'Club Atletisme Olesa',
    sourceUrl: 'https://www.olesademontserrat.cat/agenda',
    translations: {
      ca: {
        title: 'Oli Trail Montserrat 2027',
        summary: 'Cursa de muntanya de 13 km i 24 km pels senders d’oliveres i miradors de Montserrat.',
        description:
          "Organitzada pel Club Atletisme Olesa amb sortida a la Pista d'Atletisme. Avituallaments locals, samarreta tècnica i premis per categories.",
      },
      es: {
        title: 'Oli Trail Montserrat 2027',
        summary: 'Carrera de montaña de 13 km y 24 km por senderos de olivos y miradores de Montserrat.',
        description:
          'Organizada por el Club Atletisme Olesa con salida en la Pista de Atletismo. Avituallamientos locales, camiseta técnica y premios por categorías.',
      },
      en: {
        title: 'Oli Trail Montserrat 2027',
        summary: '13 km and 24 km mountain trail race through olive groves and Montserrat viewpoints.',
        description:
          'Organized by Club Atletisme Olesa starting at the Athletics Track, with local aid stations and age-group awards.',
      },
    },
    sessions: [
      {
        id: 'ses-olitrail-1',
        venueId: 'pista-atletisme',
        startAt: '2027-03-07T08:30:00+01:00',
        endAt: '2027-03-07T14:00:00+01:00',
        registrationOpensAt: '2026-12-20T09:00:00+01:00',
        registrationDeadline: '2027-03-03T23:59:00+01:00',
        ticketUrl: 'https://www.olesademontserrat.cat/agenda',
        status: 'scheduled',
      },
    ],
  },
];
