// scripts/seed_offers.js
require("dotenv").config();
const mongoose = require("mongoose");
const Offer = require("../models/Offer");

const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

if (!MONGO_URI) {
  console.error("❌ Falta MONGO_URI (o MONGODB_URI) en .env");
  process.exit(1);
}

const sampleOffers = [
  {
    title: "Pan del día (bolsa surtida)",
    description: "Bolsa con pan dulce y pan blanco del día. Ideal para aprovechar excedentes.",
    category: "Panadería",
    price: 25,
    quantity: 10,
    expirationDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    commerce: "Panadería López",
    address: "Av. Lincoln 123, Monterrey, NL",
    location: { lat: 25.6866, lng: -100.3161 },
  },
  {
    title: "Fruta mixta (1kg)",
    description: "Fruta variada (manzana, plátano, naranja) en buen estado. Últimas piezas.",
    category: "Frutas",
    price: 30,
    quantity: 6,
    expirationDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    commerce: "Frutería San Juan",
    address: "Centro, Santa Catarina, NL",
    location: { lat: 25.6769, lng: -100.4581 },
  },
  {
    title: "Comida preparada (2 porciones)",
    description: "Platillo casero del día. Se entrega caliente o para llevar.",
    category: "Comida",
    price: 60,
    quantity: 4,
    expirationDate: new Date(Date.now() + 12 * 60 * 60 * 1000),
    commerce: "Cocina Doña Lupita",
    address: "Av. Universidad 450, San Nicolás, NL",
    location: { lat: 25.7467, lng: -100.3023 },
  },
  {
    title: "Jugo natural (500ml)",
    description: "Jugo del día (naranja/zanahoria). Recién hecho, excelente para la tarde.",
    category: "Bebidas",
    price: 20,
    quantity: 12,
    expirationDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    commerce: "Jugos La Estación",
    address: "Av. Pino Suárez 90, Monterrey, NL",
    location: { lat: 25.6751, lng: -100.3090 },
  },
  {
    title: "Pasteles individuales (combo)",
    description: "Combo de 2 rebanadas surtidas. Perfecto para postre.",
    category: "Panadería",
    price: 45,
    quantity: 5,
    expirationDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    commerce: "Repostería Aurora",
    address: "Av. Revolución 2100, Monterrey, NL",
    location: { lat: 25.6396, lng: -100.2950 },
  },
  {
    title: "Ensalada fresca",
    description: "Ensalada lista con aderezo aparte. Ideal para comida ligera.",
    category: "Comida",
    price: 55,
    quantity: 7,
    expirationDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
    commerce: "Green Bowl",
    address: "San Pedro Garza García, NL",
    location: { lat: 25.6597, lng: -100.4024 },
  },
  {
    title: "Lácteos (yogurt pack)",
    description: "Paquete de yogurts con fecha próxima, refrigerados y en buen estado.",
    category: "Bebidas",
    price: 35,
    quantity: 8,
    expirationDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    commerce: "Mini Súper La Esquina",
    address: "Guadalupe, NL",
    location: { lat: 25.6763, lng: -100.2570 },
  },
  {
    title: "Verduras surtidas (bolsa)",
    description: "Bolsa con verduras variadas para caldo o guisos. Ahorra y aprovecha.",
    category: "Frutas",
    price: 28,
    quantity: 9,
    expirationDate: new Date(Date.now() + 36 * 60 * 60 * 1000),
    commerce: "Mercado La Huerta",
    address: "Apodaca, NL",
    location: { lat: 25.7813, lng: -100.1880 },
  },
];

async function main() {
  await mongoose.connect(MONGO_URI);

  // Opcional: si quieres limpiar antes
  // await Offer.deleteMany({});

  // Evitar duplicados por title+commerce (simple)
  const existing = await Offer.find({}, { title: 1, commerce: 1 });
  const keySet = new Set(existing.map(x => `${x.title}|${x.commerce}`));

  const toInsert = sampleOffers.filter(o => !keySet.has(`${o.title}|${o.commerce}`));

  if (toInsert.length === 0) {
    console.log("✅ Ya existen ofertas similares. No inserté nada.");
  } else {
    await Offer.insertMany(toInsert);
    console.log(`✅ Insertadas ${toInsert.length} ofertas.`);
  }

  await mongoose.disconnect();
}

main().catch(err => {
  console.error("❌ Error seed:", err);
  process.exit(1);
});
