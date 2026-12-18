import type { FiltersPayload } from "./types";

/** Labels only — never used as fake coupon inventory. */
export const FALLBACK_FILTERS: FiltersPayload = {
  categories: [
    { name: "Restaurantes", slug: "restaurantes", icon: "utensils" },
    { name: "Farmacias", slug: "farmacias", icon: "pill" },
    { name: "Ferreterías", slug: "ferreterias", icon: "hammer" },
    { name: "Supermercados", slug: "supermercados", icon: "shopping-cart" },
    { name: "Belleza", slug: "belleza", icon: "scissors" },
    { name: "Gimnasios", slug: "gimnasios", icon: "dumbbell" },
    { name: "Mascotas", slug: "mascotas", icon: "paw-print" },
    { name: "Entretenimiento", slug: "entretenimiento", icon: "clapperboard" },
    { name: "Cafeterías", slug: "cafeterias", icon: "coffee" },
    { name: "Tecnología", slug: "tecnologia", icon: "smartphone" },
    { name: "Educación", slug: "educacion", icon: "book-open" },
  ],
  departments: [
    "Managua",
    "León",
    "Granada",
    "Masaya",
    "Estelí",
    "Chinandega",
    "Matagalpa",
    "Rivas",
  ],
  channels: {
    store: "En tienda física",
    delivery: "Delivery",
    online: "Online",
    whatsapp: "WhatsApp",
  },
  payment_methods: {
    cash: "Efectivo",
    card: "Tarjeta",
    transfer: "Transferencia",
  },
};
