#! /usr/bin/env bun

import * as p from '@clack/prompts';
import chalk from 'chalk';
import { getAddressParts } from './src/utils/address';
import { saveAddress, getLastUsedAddress } from './src/utils/config';
import { getAvailableShops, loadShopAPI } from './src/integrations';
import { parseOrder } from './src/utils/orderParser';
import type { SavedAddress, PizzaShopAPI } from './src/types';

async function main() {
  console.clear();
  
  // Step 1 & 2: Welcome message
  p.intro(chalk.bold.yellow('🍕 Welcome to PizzaTime! 🍕'));
  
  try {
    // Step 2: Check for saved address
    let selectedAddress: SavedAddress | null = null;
    const lastAddress = getLastUsedAddress();
    
    if (lastAddress) {
      const useLastAddress = await p.confirm({
        message: `Deliver to ${chalk.cyan(lastAddress.raw)}?`,
        initialValue: true,
      });
      
      if (p.isCancel(useLastAddress)) {
        p.cancel('Order cancelled.');
        process.exit(0);
      }
      
      if (useLastAddress) {
        selectedAddress = lastAddress;
      }
    }
    
    // Step 3: Get new address if needed
    if (!selectedAddress) {
      const addressInput = await p.text({
        message: 'Enter your delivery address:',
        placeholder: '123 Main St, City, State ZIP',
        validate: (value) => {
          if (!value || value.trim().length === 0) {
            return 'Address is required';
          }
          return undefined;
        },
      });
      
      if (p.isCancel(addressInput)) {
        p.cancel('Order cancelled.');
        process.exit(0);
      }
      
      // Parse and format the address
      const addressParts = getAddressParts(addressInput);
      
      selectedAddress = {
        raw: addressInput,
        parts: addressParts,
      };
      
      // Save the address for future use
      saveAddress(selectedAddress);
      
      const s = p.spinner();
      s.start('Validating address...');
      await new Promise(resolve => setTimeout(resolve, 800));
      s.stop(chalk.green('✓ Address validated'));
    }
    
    // Step 4: Select pizza shop
    const availableShops = getAvailableShops();
    
    const selectedShopId = await p.select({
      message: 'Where would you like to order from?',
      options: availableShops.map(shop => ({
        value: shop.id,
        label: shop.displayName,
      })),
    });
    
    if (p.isCancel(selectedShopId)) {
      p.cancel('Order cancelled.');
      process.exit(0);
    }
    
    // Step 5: Load the selected shop's API
    const s = p.spinner();
    s.start(`Loading ${availableShops.find(s => s.id === selectedShopId)?.displayName}...`);
    
    let shopAPI: PizzaShopAPI;
    try {
      shopAPI = loadShopAPI(selectedShopId as string);
      await new Promise(resolve => setTimeout(resolve, 500));
      s.stop(chalk.green(`✓ Connected to ${shopAPI.name}`));
    } catch (error) {
      s.stop(chalk.red('✗ Failed to load shop'));
      p.outro(chalk.red('Unable to connect to the selected shop. Please try again later.'));
      process.exit(1);
    }
    
    // Find nearest locations
    s.start('Searching for nearby locations...');
    const locations = await shopAPI.searchLocation(selectedAddress.parts);
    s.stop(chalk.green(`✓ Found ${locations.length} location${locations.length !== 1 ? 's' : ''}`));
    
    if (locations.length === 0) {
      p.outro(chalk.red('Sorry, no locations found near your address.'));
      process.exit(1);
    }
    
    // Filter available locations
    const availableLocations = locations.filter(loc => loc.available);
    
    if (availableLocations.length === 0) {
      p.outro(chalk.red('Sorry, no locations are available for delivery to your address.'));
      process.exit(1);
    }
    
    // Let user select a location
    const selectedLocationId = await p.select({
      message: 'Select a location:',
      options: availableLocations.map(loc => ({
        value: loc.locationId,
        label: loc.name,
        hint: `${loc.distance} mi away`,
      })),
    });
    
    if (p.isCancel(selectedLocationId)) {
      p.cancel('Order cancelled.');
      process.exit(0);
    }
    
    const selectedLocation = availableLocations.find(loc => loc.locationId === selectedLocationId);
    
    if (!selectedLocation) {
      p.outro(chalk.red('Invalid location selected.'));
      process.exit(1);
    }

    // Step 5.5: Create new cart instance if supported by the shop API.
    const cartId = await shopAPI.createCart?.(selectedAddress.parts, selectedLocation.locationId);

    p.note(cartId ? `Created cart ID: ${cartId}` : 'No cart creation needed for this shop.', 'Cart Info');

    const menu = await shopAPI.getMenu(selectedLocation.locationId);
    
    // Step 6: Get order description
    const orderDescription = await p.text({
      message: 'What would you like to order?',
      placeholder: 'e.g., Two large cheese pizzas and a 2 liter of Coke',
      validate: (value) => {
        if (!value || value.trim().length === 0) {
          return 'Please describe your order';
        }
        return undefined;
      },
    });
    
    if (p.isCancel(orderDescription)) {
      p.cancel('Order cancelled.');
      process.exit(0);
    }
    
    // Step 7: Parse the order using AI/NLP
    s.start('Processing your order...');
    const orderSchema = parseOrder(orderDescription);
    await new Promise(resolve => setTimeout(resolve, 600));
    s.stop(chalk.green('✓ Order processed'));
    
    // Display parsed order for confirmation
    p.note(
      orderSchema.items.map(item => {
        const size = item.size ? `${item.size} ` : '';
        return `${item.quantity}x ${size}${item.name}`;
      }).join('\n'),
      'Your Order'
    );
    
    const confirmOrder = await p.confirm({
      message: 'Does this look correct?',
      initialValue: true,
    });
    
    if (p.isCancel(confirmOrder) || !confirmOrder) {
      p.cancel('Order cancelled.');
      process.exit(0);
    }
    
    // Step 8: Submit order to the selected shop's API
    s.start('Placing your order...');
    
    try {
      const orderResult = await shopAPI.submitOrder(
        orderSchema,
        selectedLocation.locationId,
        selectedAddress.parts
      );
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      s.stop(chalk.green('✓ Order placed successfully!'));
      
      if (orderResult.success) {
        p.outro(chalk.green.bold(
          `\n🎉 Order confirmed!\n\n` +
          `Order ID: ${orderResult.orderId}\n` +
          `Total: $${orderResult.total?.toFixed(2)}\n` +
          `Estimated delivery: ${orderResult.estimatedDeliveryTime}\n\n` +
          `Enjoy your pizza! 🍕`
        ));
      } else {
        p.outro(chalk.red(`Order failed: ${orderResult.error || 'Unknown error'}`));
        process.exit(1);
      }
    } catch (error) {
      s.stop(chalk.red('✗ Order failed'));
      p.outro(chalk.red(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`));
      process.exit(1);
    }
    
  } catch (error) {
    p.cancel('An error occurred');
    console.error(error);
    process.exit(1);
  }
}

main();
