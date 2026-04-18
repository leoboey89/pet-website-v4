export interface Stockist {
  name: string;
  type: "Pet Store" | "Veterinary Clinic" | "Grocery";
  address: string;
  state: string;
  phone: string;
  hours: string;
  productsCarried: string[];
}

export const stockists: Stockist[] = [
  {
    name: "PetLovers Centre — Mid Valley",
    type: "Pet Store",
    address: "LG-059, Mid Valley Megamall, Lingkaran Syed Putra, 59200 KL",
    state: "Kuala Lumpur",
    phone: "+60 3-2938 3388",
    hours: "10am – 10pm daily",
    productsCarried: ["Slow-Baked Duck", "Wild-Caught Salmon", "Puppy Formula"],
  },
  {
    name: "The Pet Safari — Bangsar",
    type: "Pet Store",
    address: "22, Jalan Telawi 2, Bangsar Baru, 59100 KL",
    state: "Kuala Lumpur",
    phone: "+60 3-2282 1133",
    hours: "10am – 8pm daily",
    productsCarried: ["Slow-Baked Duck", "Grass-Fed Lamb", "Venison Bites"],
  },
  {
    name: "PetSmart Pavilion",
    type: "Pet Store",
    address: "Lot 5.03, Level 5, Pavilion KL, Bukit Bintang, 55100 KL",
    state: "Kuala Lumpur",
    phone: "+60 3-2110 5566",
    hours: "10am – 10pm daily",
    productsCarried: [
      "Slow-Baked Duck",
      "Wild-Caught Salmon",
      "Daily Gut Health",
    ],
  },
  {
    name: "Vertex Veterinary Clinic",
    type: "Veterinary Clinic",
    address: "15, Jalan SS 15/4, 47500 Subang Jaya, Selangor",
    state: "Selangor",
    phone: "+60 3-5621 2233",
    hours: "9am – 6pm Mon-Sat",
    productsCarried: ["Full range"],
  },
  {
    name: "PetLovers Centre — Gurney Plaza",
    type: "Pet Store",
    address: "170-09-01, Gurney Plaza, Persiaran Gurney, 10250 Penang",
    state: "Penang",
    phone: "+60 4-229 8800",
    hours: "10am – 10pm daily",
    productsCarried: ["Slow-Baked Duck", "Puppy Formula", "Venison Bites"],
  },
  {
    name: "Happy Pets — Johor Bahru",
    type: "Pet Store",
    address: "Lot 3-15, KSL City Mall, 80200 Johor Bahru",
    state: "Johor",
    phone: "+60 7-288 3399",
    hours: "10am – 9pm daily",
    productsCarried: ["Slow-Baked Duck", "Wild-Caught Salmon"],
  },
];

export const states = [
  "All States",
  "Kuala Lumpur",
  "Selangor",
  "Penang",
  "Johor",
];
