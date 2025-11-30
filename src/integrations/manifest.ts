import type { PizzaShop } from '../types';

// Manifest of available pizza shop integrations
export const PIZZA_SHOPS: PizzaShop[] = [
  {
    id: 'dominos',
    name: 'dominos',
    displayName: "Domino's Pizza",
    enabled: true,
  },
  {
    id: 'pizzahut',
    name: 'pizzahut',
    displayName: 'Pizza Hut',
    enabled: true,
  },
  // Add more shops here as you integrate them
  // {
  //   id: 'papajohns',
  //   name: 'papajohns',
  //   displayName: "Papa John's",
  //   enabled: false,
  // },
];

export function getAvailableShops(): PizzaShop[] {
  return PIZZA_SHOPS.filter(shop => shop.enabled);
}

export function getShopById(id: string): PizzaShop | undefined {
  return PIZZA_SHOPS.find(shop => shop.id === id);
}
