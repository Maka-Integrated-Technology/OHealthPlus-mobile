// Mock data (no backend yet). Values mirror the Figma frames.
import { pharmacyAssets } from "../assets";
import type { Medicine, Pharmacy, PharmacyOrder } from "../types";

export const DELIVERY_FEE = 500;

export const medicineCategories = [
  "Pain relief",
  "Cold & flu",
  "Vitamins",
  "First aid",
];

const AMOX_DESCRIPTION =
  "Amoxicillin is a penicillin-type antibiotic used to treat bacterial infections including ear infections, strep throat, pneumonia, skin infections, and urinary tract infections.";
const AMOX_USAGE =
  "Take by mouth with or without food, usually every 8 or 12 hours. Take for the full prescribed amount of time. Do not skip doses or stop early.";

export const medicines: Medicine[] = [
  {
    id: "ibuprofen-400",
    name: "Ibuprofen 400mg",
    image: pharmacyAssets.images.blister,
    price: 1000,
    category: "Pain relief",
    requiresPrescription: false,
    inStock: true,
    description:
      "Ibuprofen is a nonsteroidal anti-inflammatory drug used to relieve pain, reduce fever and ease inflammation.",
    usage:
      "Take by mouth with food or milk, usually every 6 to 8 hours as needed. Do not exceed the recommended daily dose.",
  },
  {
    id: "amoxicillin-250",
    name: "Amoxicillin 250mg",
    image: pharmacyAssets.images.capsule,
    price: 1000,
    category: "Pain relief",
    requiresPrescription: true,
    inStock: true,
    description: AMOX_DESCRIPTION,
    usage: AMOX_USAGE,
  },
  {
    id: "amoxicillin-250b",
    name: "Amoxicillin 250mg",
    image: pharmacyAssets.images.capsule,
    price: 1000,
    category: "Pain relief",
    requiresPrescription: true,
    inStock: true,
    description: AMOX_DESCRIPTION,
    usage: AMOX_USAGE,
  },
  {
    id: "ibuprofen-400b",
    name: "Ibuprofen 400mg",
    image: pharmacyAssets.images.blister,
    price: 1000,
    category: "Pain relief",
    requiresPrescription: false,
    inStock: true,
    description:
      "Ibuprofen is a nonsteroidal anti-inflammatory drug used to relieve pain, reduce fever and ease inflammation.",
    usage:
      "Take by mouth with food or milk, usually every 6 to 8 hours as needed. Do not exceed the recommended daily dose.",
  },
  {
    id: "ibuprofen-400c",
    name: "Ibuprofen 400mg",
    image: pharmacyAssets.images.blister,
    price: 1000,
    category: "Pain relief",
    requiresPrescription: false,
    inStock: true,
    description:
      "Ibuprofen is a nonsteroidal anti-inflammatory drug used to relieve pain, reduce fever and ease inflammation.",
    usage:
      "Take by mouth with food or milk, usually every 6 to 8 hours as needed. Do not exceed the recommended daily dose.",
  },
  {
    id: "amoxicillin-250c",
    name: "Amoxicillin 250mg",
    image: pharmacyAssets.images.capsule,
    price: 1000,
    category: "Pain relief",
    requiresPrescription: true,
    inStock: true,
    description: AMOX_DESCRIPTION,
    usage: AMOX_USAGE,
  },
];

const basePharmacy = {
  name: "MedQuick Pharmacy",
  image: pharmacyAssets.images.store,
  distanceKm: 2,
  deliveryMinutes: 18,
  rating: 4.9,
};

export const pharmacies: Pharmacy[] = [
  { ...basePharmacy, id: "p1", isOpen: true, deliveryAvailable: true },
  { ...basePharmacy, id: "p2", isOpen: false, deliveryAvailable: false },
  { ...basePharmacy, id: "p3", isOpen: true, deliveryAvailable: true },
  { ...basePharmacy, id: "p4", isOpen: true, deliveryAvailable: true },
  { ...basePharmacy, id: "p5", isOpen: true, deliveryAvailable: true },
];

export const sampleOrders: PharmacyOrder[] = [
  {
    id: "ORD-2026-002",
    pharmacyName: "MedQuick Pharmacy",
    itemsCount: 3,
    total: 1500,
    status: "in_transit",
    address: "123 Olusegun Way, Abuja",
  },
];

export const formatNaira = (n: number) => `₦${n.toLocaleString("en-NG")}`;
