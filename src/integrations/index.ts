import type { PizzaShopAPI } from '../types';
import { DominosAPI } from './dominos';
import { PizzaHutAPI } from './pizzahut';

/**
 * Factory function to load the appropriate pizza shop API
 */
export function loadShopAPI(shopId: string): PizzaShopAPI {
  switch (shopId) {
    case 'dominos':
      return new DominosAPI();
    case 'pizzahut':
      return new PizzaHutAPI();
    default:
      throw new Error(`Unknown pizza shop: ${shopId}`);
  }
}

export { DominosAPI } from './dominos';
export { PizzaHutAPI } from './pizzahut';
export { PIZZA_SHOPS, getAvailableShops, getShopById } from './manifest';
