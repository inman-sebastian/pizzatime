import type { PizzaShopAPI, AddressParts, LocationResult, MenuItem, OrderSchema, OrderResult } from '../types';
import * as Dominos from "./dominos.types";
import { gql } from "graphql-request";
import LZString from "lz-string";

/**
 * Base implementation for Domino's Pizza API
 * This is a placeholder - you'll need to integrate with the actual Domino's API
 */
export class DominosAPI implements PizzaShopAPI {
    name = "Domino's Pizza";

    async searchLocation(address: AddressParts): Promise<LocationResult[]> {
        const query = gql`
        query Stores($filter: StoresFilterInput!) {
            storesV2(filter: $filter) {
                address {
                    street
                    streetNumber
                    streetName
                    unitType
                    unitNumber
                    city
                    region
                    postalCode
                    countyNumber
                    countyName
                    __typename
                }
                stores {
                    id
                    storeName
                    etaMinutes
                    estimatedWaitMinutes
                    address
                    street
                    city
                    region
                    postalCode
                    latitude
                    longitude
                    landmark
                    distance
                    openLabel
                    isOpen
                    phone
                    allowCarsideDelivery
                    storeAvailability {
                        nextOpenDateTime
                        nextCloseDateTime
                        isNextOpenTimeWithinFutureOrderLimit
                        serviceMethodAvailability {
                        delivery {
                            isAvailable
                            __typename
                        }
                        hotspot {
                            isAvailable
                            __typename
                        }
                        deliverToMe {
                            isAvailable
                            __typename
                        }
                        carryout {
                            isAvailable
                            __typename
                        }
                        pickup {
                            isAvailable
                            __typename
                        }
                        carside {
                            isAvailable
                            __typename
                        }
                        __typename
                        }
                        __typename
                    }
                    __typename
                }
                __typename
            }
        }`;

        const variables = {
            filter: {
                byProximity: {
                    city: address.city || '',
                    postalCode: address.zipCode || '',
                    serviceMethod: "DELIVERY",
                    state: address.state || '',
                    street: `${address.streetNumber || ''} ${address.streetName || ''}`.trim()
                }
            }
        };

        const response = await fetch('https://www.dominos.com/api/web-bff/graphql', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                operationName: "Stores",
                query,
                variables,
            })
        });

        const { data } = await response.json() as { data: { storesV2: Dominos.StoresInformation } };

        const locations: LocationResult[] = data.storesV2.stores?.map(store => store && ({
            locationId: store.id,
            // replace newlines with commas then remove the last comma if present
            name: store.storeName.replace(/\n/g, ', ').replace(/,\s*$/, '').trim(),
            address: store.address.replace(/\n/g, ', ').replace(/,\s*$/, '').trim(),
            distance: store.distance,
            available: store.storeAvailability?.serviceMethodAvailability?.delivery?.isAvailable,
        })) as LocationResult[] ?? [];

        return locations;
    }

    async createCart(address: AddressParts,locationId: string): Promise<string> {
        const query = gql`
        mutation CreateCart($cart: CartInput!) {
            createCart(cart: $cart) {
                id
                isMissingProducts
                isMissingDeals
                __typename
            }
        }`;

        const variables = {
            cart: {
                storeId: locationId,
                serviceMethod: "DELIVERY",
                timing: {
                    type: "ASAP"
                },
                forceRemoveDeal: false,
                location: {
                    addressType: "House",
                    city: address.city || "",
                    state: address.state || "",
                    streetAddress: `${address.streetNumber || ''} ${address.streetName || ''}`.trim(),
                    zipCode: address.zipCode || ""
                }
            }
        }

        const response = await fetch('https://www.dominos.com/api/web-bff/graphql', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                operationName: "CreateCart",
                query,
                variables,
            })
        });

        const { data } = await response.json() as { data: { createCart: Dominos.Cart }};

        return data.createCart.id;
    }

    async getMenu(locationId: string): Promise<MenuItem[]> {
        // TODO: Integrate with actual Domino's menu API
        console.log('Fetching menu for location:', locationId);

        const endpoint = "https://www.dominos.com/_next/data/8zBtP6nHbI5DHX6fG_7y1/en/menu.json";
        const response = await fetch(endpoint);
        const { compressed } = await response.json() as { compressed: string };
        const decompressed = LZString.decompressFromUTF16(compressed);

        console.log(decompressed);

        try {
            const json = JSON.parse(decompressed);
            console.log("JSON:", json);
        } catch {
            console.log("Not JSON, raw:", decompressed);
        }

        return [
            { id: 'pizza-1', name: 'Pepperoni Pizza', category: 'pizza', sizes: ['small', 'medium', 'large'] },
            { id: 'pizza-2', name: 'Cheese Pizza', category: 'pizza', sizes: ['small', 'medium', 'large'] },
            { id: 'side-1', name: 'Breadsticks', category: 'side' },
            { id: 'drink-1', name: 'Coke 2L', category: 'drink' },
        ];
    }

    async submitOrder(order: OrderSchema, locationId: string, address: AddressParts): Promise<OrderResult> {
        // TODO: Integrate with actual Domino's order API
        console.log('Submitting order to Domino\'s:', { order, locationId, address });

        return {
            success: true,
            orderId: `DOM-${Date.now()}`,
            total: 25.99,
            estimatedDeliveryTime: '30-40 minutes',
        };
    }
}
