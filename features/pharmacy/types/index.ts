// Pharmacy types.
// NOTE: the pharmacy/marketplace API does not exist in the backend yet — the
// UI is driven by mock data in ../constants (same approach as features/labs).

export type PharmacyFilter = "all" | "open" | "fast" | "rated";

export interface Pharmacy {
  id: string;
  name: string;
  image: number;
  isOpen: boolean;
  deliveryAvailable: boolean;
  distanceKm: number;
  deliveryMinutes: number;
  rating: number;
}

export interface Medicine {
  id: string;
  name: string;
  image: number;
  price: number;
  category: string;
  requiresPrescription: boolean;
  inStock: boolean;
  description: string;
  usage: string;
}

export type CoverageStatus = "covered" | "partial" | "not_covered";

export interface CartItem {
  medicine: Medicine;
  quantity: number;
  coverage: CoverageStatus;
}

export type OrderStatus = "in_transit" | "preparing" | "delivered" | "cancelled";

export interface PharmacyOrder {
  id: string;
  pharmacyName: string;
  itemsCount: number;
  total: number;
  status: OrderStatus;
  address: string;
}
