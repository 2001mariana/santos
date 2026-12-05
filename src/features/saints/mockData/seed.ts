import type { SaintSeed } from "../types/saint.types";

export const saints: SaintSeed[] = [
  {
    id: "francisco-assis",
    slug: "sao-francisco-de-assis",
    name: "São Francisco de Assis",
    title: "Padroeiro da ecologia e dos animais",
    summary:
      "Religioso italiano que escolheu a pobreza voluntária e fundou uma fraternidade dedicada ao Evangelho, ao cuidado e à reconciliação.",
    biography: [
      "Nascido em Assis por volta de 1181, Francisco deixou a vida de comerciante depois de um período de enfermidade e discernimento. Passou a servir pessoas marginalizadas e a restaurar pequenas igrejas.",
      "Sua fraternidade recebeu aprovação papal em 1209. O modo de vida franciscano combinava pobreza, pregação itinerante, fraternidade e respeito por toda a criação.",
    ],
    miracles: [
      {
        id: "lobo-gubbio",
        title: "O lobo de Gubbio",
        description:
          "A tradição narra que Francisco pacificou um lobo que ameaçava Gubbio, estabelecendo um acordo de cuidado entre o animal e os moradores.",
      },
    ],
    categories: ["fundadores", "franciscanos", "ecologia"],
    birthYear: 1181,
    deathYear: 1226,
    image: {
      src: "https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=960&h=1200&fm=webp",
      alt: "Estátua de um frade em ambiente de pedra",
      width: 960,
      height: 1200,
      credit: "Unsplash",
    },
    createdAt: "2026-01-10",
    updatedAt: "2026-09-01",
  },
  {
    id: "teresa-calcuta",
    slug: "santa-teresa-de-calcuta",
    name: "Santa Teresa de Calcutá",
    title: "Fundadora das Missionárias da Caridade",
    summary:
      "Religiosa dedicada ao atendimento de pessoas pobres, enfermas e abandonadas, com uma obra que se expandiu de Calcutá para diversos países.",
    biography: [
      "Agnes Gonxha Bojaxhiu nasceu em 1910 e ingressou na vida religiosa ainda jovem. Em 1929 chegou à Índia, onde ensinou antes de iniciar um novo trabalho nas ruas de Calcutá.",
      "Em 1950 fundou as Missionárias da Caridade. A congregação organizou casas de acolhimento e cuidados para pessoas sem acesso a redes de proteção.",
    ],
    miracles: [
      {
        id: "monica-besra",
        title: "Cura de Monica Besra",
        description:
          "A Igreja reconheceu como milagre a cura de Monica Besra, ocorrida na Índia e investigada durante o processo de beatificação.",
      },
    ],
    categories: ["fundadores", "missionarios"],
    birthYear: 1910,
    deathYear: 1997,
    image: {
      src: "https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=960&h=1200&fm=webp",
      alt: "Religiosa em momento de recolhimento",
      width: 960,
      height: 1200,
      credit: "Unsplash",
    },
    createdAt: "2026-01-12",
    updatedAt: "2026-09-01",
  },
  {
    id: "agostinho",
    slug: "santo-agostinho",
    name: "Santo Agostinho",
    title: "Bispo de Hipona e doutor da Igreja",
    summary:
      "Filósofo e teólogo norte-africano cuja busca intelectual, conversão e obra escrita marcaram profundamente o pensamento cristão ocidental.",
    biography: [
      "Agostinho nasceu em Tagaste, no norte da África, em 354. Estudou retórica e atravessou diferentes escolas filosóficas antes de sua conversão em Milão.",
      "Como bispo de Hipona, escreveu sobre graça, liberdade, memória e vida comunitária. Confissões e A Cidade de Deus permanecem entre suas obras mais lidas.",
    ],
    miracles: [
      {
        id: "cura-inocencio",
        title: "A cura de Inocêncio",
        description:
          "Em A Cidade de Deus, Agostinho relata a cura inesperada de Inocêncio, advogado de Cartago acometido por uma enfermidade grave.",
      },
    ],
    categories: ["doutores-da-igreja", "bispos"],
    birthYear: 354,
    deathYear: 430,
    image: {
      src: "https://images.unsplash.com/photo-1560184611-ff3e53f00e8f?auto=format&fit=crop&w=960&h=1200&fm=webp",
      alt: "Escultura histórica diante de uma igreja",
      width: 960,
      height: 1200,
      credit: "Unsplash",
    },
    createdAt: "2026-01-15",
    updatedAt: "2026-09-01",
  },
  {
    id: "joana-arc",
    slug: "santa-joana-darc",
    name: "Santa Joana d'Arc",
    title: "Padroeira da França",
    summary:
      "Jovem camponesa francesa que participou da Guerra dos Cem Anos, foi julgada em Rouen e se tornou símbolo de coragem e consciência.",
    biography: [
      "Joana nasceu por volta de 1412 em Domrémy. Aos dezessete anos, apresentou-se a Carlos VII e participou da campanha que encerrou o cerco de Orléans.",
      "Capturada em 1430, foi submetida a julgamento e executada em 1431. Um novo processo anulou a condenação em 1456; sua canonização ocorreu em 1920.",
    ],
    miracles: [
      {
        id: "orleans",
        title: "Libertação de Orléans",
        description:
          "A rápida mudança no cerco de Orléans em 1429 foi associada pela tradição à missão espiritual declarada por Joana.",
      },
    ],
    categories: ["martires", "jovens"],
    birthYear: 1412,
    deathYear: 1431,
    image: {
      src: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=960&h=1200&fm=webp",
      alt: "Pintura clássica de figura histórica",
      width: 960,
      height: 1200,
      credit: "Unsplash",
    },
    createdAt: "2026-01-18",
    updatedAt: "2026-09-01",
  },
  {
    id: "bento",
    slug: "sao-bento",
    name: "São Bento",
    title: "Pai do monaquismo ocidental",
    summary:
      "Monge italiano associado à Regra de São Bento, texto que organiza vida comunitária, oração, estudo, hospitalidade e trabalho.",
    biography: [
      "Bento nasceu em Núrsia por volta de 480. Depois de viver como eremita, reuniu comunidades e estabeleceu-se em Monte Cassino.",
      "Sua Regra propõe equilíbrio entre oração e trabalho, escuta mútua e acolhimento. Mosteiros beneditinos conservaram textos e organizaram centros de ensino.",
    ],
    miracles: [
      {
        id: "copo",
        title: "O copo quebrado",
        description:
          "A tradição relata que um copo envenenado se partiu quando Bento fez sobre ele o sinal da cruz antes de beber.",
      },
    ],
    categories: ["fundadores", "monges"],
    birthYear: 480,
    deathYear: 547,
    image: {
      src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=960&h=1200&fm=webp",
      alt: "Interior silencioso de um mosteiro",
      width: 960,
      height: 1200,
      credit: "Unsplash",
    },
    createdAt: "2026-02-01",
    updatedAt: "2026-09-01",
  },
  {
    id: "clara",
    slug: "santa-clara-de-assis",
    name: "Santa Clara de Assis",
    title: "Fundadora das Clarissas",
    summary:
      "Religiosa de Assis que estruturou uma comunidade feminina franciscana e defendeu uma forma de vida baseada em pobreza e fraternidade.",
    biography: [
      "Clara nasceu em Assis em 1194. Inspirada pela pregação de Francisco, deixou sua casa e iniciou uma comunidade em São Damião.",
      "Conduziu a comunidade por quatro décadas e obteve aprovação para sua Regra pouco antes de morrer, em 1253.",
    ],
    miracles: [
      {
        id: "sao-damiao",
        title: "Defesa de São Damião",
        description:
          "Relatos franciscanos associam a oração de Clara à retirada de tropas que ameaçavam o mosteiro de São Damião.",
      },
    ],
    categories: ["fundadores", "franciscanos"],
    birthYear: 1194,
    deathYear: 1253,
    image: {
      src: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?auto=format&fit=crop&w=960&h=1200&fm=webp",
      alt: "Vitral de uma igreja iluminado pelo sol",
      width: 960,
      height: 1200,
      credit: "Unsplash",
    },
    createdAt: "2026-02-04",
    updatedAt: "2026-09-01",
  },
  {
    id: "teresa-avila",
    slug: "santa-teresa-davila",
    name: "Santa Teresa d'Ávila",
    title: "Doutora da Igreja e reformadora carmelita",
    summary:
      "Escritora espanhola e reformadora do Carmelo, conhecida por textos sobre oração, discernimento e desenvolvimento da vida interior.",
    biography: [
      "Teresa nasceu em Ávila em 1515 e entrou no Carmelo da Encarnação. A partir de 1562, fundou comunidades com vida mais simples e contemplativa.",
      "Em obras como O Castelo Interior, descreveu a oração por imagens concretas e defendeu formação, amizade e responsabilidade comunitária.",
    ],
    miracles: [
      {
        id: "cura-braco",
        title: "Cura de um braço",
        description:
          "Um dos testemunhos reunidos em seu processo descreve a recuperação de uma lesão grave depois de uma intercessão atribuída a Teresa.",
      },
    ],
    categories: ["doutores-da-igreja", "fundadores"],
    birthYear: 1515,
    deathYear: 1582,
    image: {
      src: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=960&h=1200&fm=webp",
      alt: "Nave de igreja com luz natural",
      width: 960,
      height: 1200,
      credit: "Unsplash",
    },
    createdAt: "2026-02-08",
    updatedAt: "2026-09-01",
  },
  {
    id: "maximiliano-kolbe",
    slug: "sao-maximiliano-kolbe",
    name: "São Maximiliano Kolbe",
    title: "Frade franciscano e mártir",
    summary:
      "Frade polonês que desenvolveu obras de comunicação e, prisioneiro em Auschwitz, ofereceu a própria vida no lugar de outro homem.",
    biography: [
      "Rajmund Kolbe nasceu em 1894 na Polônia e entrou na Ordem dos Frades Menores Conventuais. Estudou em Roma e organizou publicações de ampla circulação.",
      "Preso durante a ocupação nazista, foi enviado a Auschwitz. Em 1941 tomou o lugar de Franciszek Gajowniczek entre dez condenados a morrer.",
    ],
    miracles: [
      {
        id: "angela",
        title: "Cura de Angela Testoni",
        description:
          "A cura de Angela Testoni de tuberculose foi uma das ocorrências examinadas e reconhecidas no processo de beatificação de Kolbe.",
      },
    ],
    categories: ["martires", "franciscanos"],
    birthYear: 1894,
    deathYear: 1941,
    image: {
      src: "https://images.unsplash.com/photo-1519491050282-cf00c82424b4?auto=format&fit=crop&w=960&h=1200&fm=webp",
      alt: "Corredor histórico de pedra com luz ao fundo",
      width: 960,
      height: 1200,
      credit: "Unsplash",
    },
    createdAt: "2026-02-12",
    updatedAt: "2026-09-01",
  },
];