import Conf from 'conf';
import type { UserConfig, SavedAddress } from '../types';

const config = new Conf<UserConfig>({
  projectName: 'pizzatime',
  defaults: {
    addresses: [],
  },
});

export function saveAddress(address: SavedAddress): void {
  const addresses = config.get('addresses', []);
  
  // Check if address already exists
  const existingIndex = addresses.findIndex(a => a.raw === address.raw);
  
  if (existingIndex >= 0) {
    addresses[existingIndex] = address;
  } else {
    addresses.push(address);
  }
  
  config.set('addresses', addresses);
  config.set('lastUsedAddress', address.raw);
}

export function getLastUsedAddress(): SavedAddress | null {
  const lastUsed = config.get('lastUsedAddress');
  if (!lastUsed) return null;
  
  const addresses = config.get('addresses', []);
  return addresses.find(a => a.raw === lastUsed) || null;
}

export function getAllAddresses(): SavedAddress[] {
  return config.get('addresses', []);
}

export function clearConfig(): void {
  config.clear();
}

export { config };
