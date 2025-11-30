import type { PizzaShopAPI, AddressParts, LocationResult, MenuItem, OrderSchema, OrderResult } from '../types';

/**
 * Base implementation for Pizza Hut API
 * This is a placeholder - you'll need to integrate with the actual Pizza Hut API
 */
export class PizzaHutAPI implements PizzaShopAPI {
  name = 'Pizza Hut';
  apiKey = "8CNl1ssOwYGrdFM924imkWYbXnJ5totq";

  async searchLocation(address: AddressParts): Promise<LocationResult[]> {

    const endpoint = new URL("https://services.digital.pizzahut.com/phdapi/v2/stores/search");
    endpoint.searchParams.append("key", this.apiKey);

    const response = await fetch(endpoint, {
        method: "POST",
        body: JSON.stringify({
            occasion_id: "DELIVERY",
            address1: `${address.streetNumber} ${address.streetName}`.trim(),
            address2: address.unit || "",
            city: address.city || "",
            state: address.state || "",
            postal_code: address.zipCode || ""
        })
    })

    const data = await response.json();

    console.log('Pizza Hut location search response:', data);
    
    return [
      {
        locationId: 'pizzahut-5678',
        name: 'Pizza Hut - Downtown',
        address: `${address.city}, ${address.state}`,
        distance: 1.8,
        available: true,
      },
      {
        locationId: 'pizzahut-9101',
        name: 'Pizza Hut - Westside',
        address: `${address.city}, ${address.state}`,
        distance: 4.2,
        available: true,
      },
    ];
  }

  async getMenu(locationId: string): Promise<MenuItem[]> {
    // TODO: Integrate with actual Pizza Hut menu API
    console.log('Fetching menu for location:', locationId);
    
    return [
      { id: 'pizza-1', name: 'Pepperoni Lovers', category: 'pizza', sizes: ['medium', 'large', 'xlarge'] },
      { id: 'pizza-2', name: 'Supreme Pizza', category: 'pizza', sizes: ['medium', 'large', 'xlarge'] },
      { id: 'side-1', name: 'Breadsticks', category: 'side' },
      { id: 'drink-1', name: 'Pepsi 2L', category: 'drink' },
    ];
  }

  async submitOrder(order: OrderSchema, locationId: string, address: AddressParts): Promise<OrderResult> {
    // TODO: Integrate with actual Pizza Hut order API
    console.log('Submitting order to Pizza Hut:', { order, locationId, address });
    
    return {
      success: true,
      orderId: `PH-${Date.now()}`,
      total: 28.99,
      estimatedDeliveryTime: '35-45 minutes',
    };
  }
}
