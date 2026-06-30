const db = require('./db');

const defaultRates = {
  gold22: 6500,
  gold24: 7100,
  gold18: 5320,
  silver_g: 95,
  silver_kg: 95000,
  makingGold: 12,
  makingSilver: 8
};

const products = [
  { id: 1, name: "Lakshmi Temple Necklace", category: "temple", weight: 18.5, purity: "22KT", emoji: "📿" },
  { id: 2, name: "Chandbali Jhumka Pair", category: "earrings", weight: 8.2, purity: "22KT", emoji: "💎" },
  { id: 3, name: "Kasu Mala (Coin Necklace)", category: "temple", weight: 28.0, purity: "22KT", emoji: "📿" },
  { id: 4, name: "Daily Wear Chain", category: "chains", weight: 5.0, purity: "22KT", emoji: "⛓️" },
  { id: 5, name: "Stone Bangle Set (4 pcs)", category: "bangles", weight: 32.0, purity: "22KT", emoji: "⭕" },
  { id: 6, name: "Thali / Mangalsutra", category: "temple", weight: 6.0, purity: "22KT", emoji: "🕉️" },
  { id: 7, name: "Kids Anklet Pair", category: "anklets", weight: 4.0, purity: "22KT", emoji: "👣" },
  { id: 8, name: "Gents Ring", category: "rings", weight: 7.0, purity: "22KT", emoji: "💍" },
  { id: 9, name: "Bridal Full Set", category: "bridal", weight: 85.0, purity: "22KT", emoji: "👑" },
  { id: 10, name: "Ear Stud Pair (small)", category: "earrings", weight: 2.0, purity: "22KT", emoji: "✨" },
  { id: 11, name: "Traditional Silver Anklets", category: "anklets", weight: 45.0, purity: "Silver", emoji: "👣" },
  { id: 12, name: "Silver Pooja Plate", category: "temple", weight: 120.0, purity: "Silver", emoji: "🍽️" }
];

db.seedDefaults(products, defaultRates);
console.log('Seed completed. Database created/updated.');
