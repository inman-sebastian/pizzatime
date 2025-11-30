// Core type definitions for the pizzatime CLI

export interface AddressParts {
  streetNumber: string | null;
  streetName: string | null;
  unit: string | null;
  city: string | null;
  state: string | null;
  zipCode: string | null;
}

export interface SavedAddress {
  raw: string;
  parts: AddressParts;
  label?: string;
}

export interface UserConfig {
  addresses: SavedAddress[];
  lastUsedAddress?: string;
  paymentMethods?: PaymentMethod[];
}

export interface PaymentMethod {
  id: string;
  type: 'credit' | 'debit';
  lastFour: string;
  expiryMonth: number;
  expiryYear: number;
  label?: string;
}

export interface PizzaShop {
  id: string;
  name: string;
  displayName: string;
  enabled: boolean;
}

export interface OrderItem {
  type: 'pizza' | 'side' | 'drink' | 'dessert';
  name: string;
  size?: 'small' | 'medium' | 'large' | 'xlarge';
  quantity: number;
  toppings?: string[];
  specialInstructions?: string;
}

export interface OrderSchema {
  items: OrderItem[];
  totalItems: number;
  estimatedTotal?: number;
}

export interface PizzaShopAPI {
  // Base interface that all pizza shop integrations must implement
  name: string;
  searchLocation(address: AddressParts): Promise<LocationResult[]>;
  createCart?(address: AddressParts, locationId: string): Promise<string>;
  getMenu(locationId: string): Promise<MenuItem[]>;
  submitOrder(order: OrderSchema, locationId: string, address: AddressParts): Promise<OrderResult>;
}

export interface LocationResult {
  locationId: string;
  name: string;
  address: string;
  distance?: number;
  available: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  sizes?: string[];
  price?: number;
}

export interface OrderResult {
  success: boolean;
  orderId?: string;
  total?: number;
  estimatedDeliveryTime?: string;
  error?: string;
}
