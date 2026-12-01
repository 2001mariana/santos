import type { SaintSeed } from "../types/saint.types";

const saints: SaintSeed[] = [
  {
    "id": "francisco-assis",
    "slug": "sao-francisco-de-assis",
    "name": "São Francisco de Assis",
    "title": "Padroeiro da ecologia e dos animais",
    "summary": "Religioso italiano que escolheu a pobreza voluntária e fundou uma fraternidade dedicada ao Evangelho, ao cuidado e à reconciliação.",
    "biography": [
      "Nascido em Assis por volta de 1181, Francisco deixou a vida de comerciante depois de um período de enfermidade e discernimento. Passou a servir pessoas marginalizadas e a restaurar pequenas igrejas.",
      "Sua fraternidade recebeu aprovação papal em 1209. O modo de vida franciscano combinava pobreza, pregação itinerante, fraternidade e respeito por toda a criação."
    ],
    "miracles": [
      {
        "id": "lobo-gubbio",
        "title": "O lobo de Gubbio",
        "description": "A tradição narra que Francisco pacificou um lobo que ameaçava Gubbio, estabelecendo um acordo de cuidado entre o animal e os moradores."
      }
    ],
    "categories": ["fundadores", "franciscanos", "ecologia"],
    "birthYear": 1181,
    "deathYear": 1226,
    "image": {
      "src": "https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=960&h=1200&fm=webp",
      "alt": "Estátua de um frade em ambiente de pedra",
      "width": 960,
      "height": 1200,
      "credit": "Unsplash"
    },
    "createdAt": "2026-01-10",
    "updatedAt": "2026-09-01"
  }
]
export default saints;