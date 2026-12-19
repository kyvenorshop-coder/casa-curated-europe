import image0 from "@/assets/abir-wd8-CwGJWMxa.jpg.asset.json";
import image1 from "@/assets/kyvenor-freshflow-D4cphUex.jpg.asset.json";
import image2 from "@/assets/kyvenor-smart-campanello-C2AegiYQ.jpg.asset.json";
import image3 from "@/assets/soap-B3T2vhR4.jpg.asset.json";
import image4 from "@/assets/petfeeder-Cmidfe9b.jpg.asset.json";
import image5 from "@/assets/kyvenor-spinclean-CAfaXKrU.jpg.asset.json";
import image6 from "@/assets/kyvenor-glowsense-B-heiSHF.jpg.asset.json";
import image7 from "@/assets/kyvenor-playmate-C_-jmcTm.jpg.asset.json";
import action from "@/assets/wd8-in-azione-Da-0vBYf.jpg.asset.json";
import details from "@/assets/wd8-dettagli-BgOi-wfj.jpg.asset.json";
import specs from "@/assets/wd8-specifiche-oEQIhTuN.jpg.asset.json";

const assetOrigin = "https://casa-curated-europe.lovable.app";

function hostedImage(path: string) {
  return new URL(path, assetOrigin).toString();
}

export type Product = {
  slug: string;
  name: string;
  category: string;
  subtitle: string;
  description: string;
  priceCents: number;
  originalPriceCents?: number;
  benefits: string[];
  image: string;
  gallery: string[];
};
const catalog: Product[] = [
  {
    slug: "robot-lavavetri-kyvenor-wd8",
    name: "Kyvenor WD8",
    category: "Elettrodomestici per la casa",
    subtitle: "Robot lavavetri con pulizia intelligente AI",
    description:
      "Robot lavavetri avanzato con doppio spruzzatore d'acqua e pulizia AI: pulisce finestre e vetrate da solo. Aspirazione 3000 Pa, controllo da App o telecomando e sistema anti-caduta con batteria di riserva UPS.",
    priceCents: 14999,
    benefits: [
      "Pulizia AI con doppio spruzzatore d'acqua",
      "Aspirazione potente 3000 Pa",
      "Controllo da App e telecomando",
      "Sistema anti-caduta con batteria UPS",
    ],
    image: image0.url,
    gallery: [image0.url, action.url, details.url, specs.url],
  },
  {
    slug: "fontana-automatica-gatti-kyvenor-freshflow",
    name: "Kyvenor FreshFlow",
    category: "Animali",
    subtitle: "Fontana automatica per gatti in acciaio Inox 304",
    description:
      "Fontana automatica per gatti in acciaio Inox 304. Pensato per semplificarti la vita di tutti i giorni, con la qualità Kyvenor.",
    priceCents: 4999,
    benefits: [
      "Acqua sempre fresca e filtrata",
      "Acciaio Inox 304 igienico",
      "Silenziosa, ideale di notte",
    ],
    image: image1.url,
    gallery: [image1.url],
  },
  {
    slug: "campanello-video-wireless-kyvenor-smart-campanello",
    name: "Kyvenor Smart Campanello",
    category: "Sicurezza e videosorveglianza",
    subtitle: "Campanello video wireless intelligente",
    description:
      "Campanello video wireless intelligente. Pensato per semplificarti la vita di tutti i giorni, con la qualità Kyvenor.",
    priceCents: 7299,
    benefits: [
      "Vedi chi suona dal telefono",
      "Installazione wireless in pochi minuti",
      "Visione notturna",
    ],
    originalPriceCents: 7499,
    image: image2.url,
    gallery: [image2.url],
  },
  {
    slug: "dispenser-sapone-automatico-kyvenor-foamtouch",
    name: "Kyvenor FoamTouch",
    category: "Bagno",
    subtitle: "Dispenser di sapone automatico senza contatto",
    description:
      "Dispenser di sapone automatico senza contatto. Pensato per semplificarti la vita di tutti i giorni, con la qualità Kyvenor.",
    priceCents: 3490,
    benefits: [
      "Schiuma senza toccare nulla",
      "Più igiene per tutta la famiglia",
      "Meno sprechi di sapone",
    ],
    image: image3.url,
    gallery: [image3.url],
  },
  {
    slug: "distributore-cibo-automatico-animali-kyvenor-petfeeder-pro",
    name: "Kyvenor PetFeeder Pro 4L",
    category: "Animali",
    subtitle: "Distributore automatico di cibo per cani e gatti",
    description:
      "Distributore automatico di cibo per cani e gatti. Pensato per semplificarti la vita di tutti i giorni, con la qualità Kyvenor.",
    priceCents: 5990,
    benefits: [
      "Pasti programmati anche quando sei fuori",
      "Serbatoio da 4 litri",
      "Porzioni sempre precise",
    ],
    image: image4.url,
    gallery: [image4.url],
  },
  {
    slug: "spazzola-elettrica-rotante-kyvenor-spinclean",
    name: "Kyvenor SpinClean",
    category: "Pulizia casa",
    subtitle: "Spazzola elettrica rotante senza fili per bagno e cucina",
    description:
      "Spazzola elettrica rotante senza fili per bagno e cucina. Pensato per semplificarti la vita di tutti i giorni, con la qualità Kyvenor.",
    priceCents: 3990,
    benefits: [
      "Via il calcare senza fatica",
      "Senza fili, ricaricabile",
      "Testine intercambiabili",
    ],
    image: image5.url,
    gallery: [image5.url],
  },
  {
    slug: "luci-led-sensore-movimento-kyvenor-glowsense",
    name: "Kyvenor GlowSense",
    category: "Casa",
    subtitle: "Luci LED ricaricabili con sensore di movimento",
    description:
      "Luci LED ricaricabili con sensore di movimento. Pensato per semplificarti la vita di tutti i giorni, con la qualità Kyvenor.",
    priceCents: 2990,
    benefits: ["Si accendono quando passi", "Ricaricabili, zero cavi", "Si applicano ovunque"],
    image: image6.url,
    gallery: [image6.url],
  },
  {
    slug: "gioco-interattivo-gatti-kyvenor-playmate",
    name: "Kyvenor PlayMate",
    category: "Animali",
    subtitle: "Gioco interattivo automatico per gatti",
    description:
      "Gioco interattivo automatico per gatti. Pensato per semplificarti la vita di tutti i giorni, con la qualità Kyvenor.",
    priceCents: 2490,
    benefits: [
      "Il tuo gatto si diverte da solo",
      "Movimenti imprevedibili",
      "Combatte noia e sovrappeso",
    ],
    image: image7.url,
    gallery: [image7.url],
  },
];

export const products: Product[] = catalog.map((product) => ({
  ...product,
  image: hostedImage(product.image),
  gallery: product.gallery.map(hostedImage),
}));

export const WD8_SLUG = "robot-lavavetri-kyvenor-wd8";
export const shippingCountries = [
  "IT",
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "CZ",
  "DK",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "HU",
  "IE",
  "LV",
  "LT",
  "LU",
  "MT",
  "NL",
  "PL",
  "PT",
  "RO",
  "SK",
  "SI",
  "ES",
  "SE",
] as const;
export const storePolicy = {
  shippingCents: 0,
  deliveryMinBusinessDays: 7,
  deliveryMaxBusinessDays: 12,
  returnDays: 14,
  warrantyMonths: 24,
};
export function findProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
export function formatPrice(cents: number) {
  return new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(cents / 100);
}
export function specifications(product: Product): [string, string][] {
  if (product.slug === WD8_SLUG)
    return [
      ["Potenza di aspirazione", "3000 Pa"],
      ["Motore", "Brushless (<800 W)"],
      ["Lunghezza cavo", "5,5 metri"],
      ["Modalità di pulizia", "4 modalità (N, Z, N+Z, Punto fisso)"],
      ["Sicurezza UPS", "Fino a 40 minuti di autonomia in caso di blackout"],
      ["Controllo", "App e telecomando"],
      ["Spruzzatori", "Doppio spruzzatore d'acqua"],
      ["Garanzia", "24 mesi (garanzia legale)"],
    ];
  return [
    ["Categoria", product.category],
    ["Spedizione", "Gratuita, 7-12 giorni lavorativi"],
    ["Reso", "Entro 14 giorni"],
    ["Garanzia", "24 mesi (garanzia legale)"],
  ];
}
