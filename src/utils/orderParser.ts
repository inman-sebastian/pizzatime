import type { OrderSchema, OrderItem } from '../types';

/**
 * Parse natural language order description into structured schema
 * This uses pattern matching and keyword extraction
 * For production, you could integrate with an AI API (OpenAI, Anthropic, etc.)
 */
export function parseOrder(orderDescription: string): OrderSchema {
  const items: OrderItem[] = [];
  const normalized = orderDescription.toLowerCase().trim();
  
  // Common pizza sizes
  const sizes = ['small', 'medium', 'large', 'xlarge', 'extra large', 'personal'];
  
  // Common item types
  const pizzaTypes = ['pepperoni', 'cheese', 'hawaiian', 'supreme', 'veggie', 'meat lovers', 'margherita', 'bbq chicken'];
  const sideTypes = ['breadsticks', 'wings', 'garlic bread', 'salad', 'pasta'];
  const drinkTypes = ['coke', 'pepsi', 'sprite', '7up', 'fanta', 'dr pepper', 'lemonade', 'water'];
  const dessertTypes = ['brownie', 'cinnamon sticks', 'cookie', 'cake'];
  
  // Split by common separators
  const parts = normalized.split(/(?:,|\band\b)+/).map(p => p.trim());
  
  for (const part of parts) {
    if (!part) continue;
    
    // Extract quantity
    const quantityMatch = part.match(/(?:^|\s)(one|two|three|four|five|six|seven|eight|nine|ten|\d+)\s/i);
    let quantity = 1;
    
    if (quantityMatch && quantityMatch[1]) {
      const qtyStr = quantityMatch[1].toLowerCase();
      const wordToNumber: Record<string, number> = {
        'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5,
        'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10
      };
      quantity = wordToNumber[qtyStr] || parseInt(qtyStr) || 1;
    }
    
    // Extract size
    let size: OrderItem['size'] = undefined;
    for (const s of sizes) {
      if (part.includes(s)) {
        if (s === 'extra large' || s === 'xlarge') {
          size = 'xlarge';
        } else if (s === 'personal') {
          size = 'small';
        } else {
          size = s as OrderItem['size'];
        }
        break;
      }
    }
    
    // Determine item type and name
    let itemType: OrderItem['type'] = 'pizza';
    let itemName = '';
    
    // Check for pizza
    let found = false;
    for (const pizza of pizzaTypes) {
      if (part.includes(pizza)) {
        itemType = 'pizza';
        itemName = pizza.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
        if (!part.includes('pizza')) {
          itemName += ' Pizza';
        }
        found = true;
        break;
      }
    }
    
    // Check for sides
    if (!found) {
      for (const side of sideTypes) {
        if (part.includes(side)) {
          itemType = 'side';
          itemName = side.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
          found = true;
          break;
        }
      }
    }
    
    // Check for drinks
    if (!found) {
      for (const drink of drinkTypes) {
        if (part.includes(drink)) {
          itemType = 'drink';
          itemName = drink.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
          
          // Check for liter size
          if (part.includes('2 liter') || part.includes('2l') || part.includes('2-liter')) {
            itemName += ' 2L';
          } else if (part.includes('1 liter') || part.includes('1l')) {
            itemName += ' 1L';
          }
          
          found = true;
          break;
        }
      }
    }
    
    // Check for desserts
    if (!found) {
      for (const dessert of dessertTypes) {
        if (part.includes(dessert)) {
          itemType = 'dessert';
          itemName = dessert.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
          found = true;
          break;
        }
      }
    }
    
    // If still not found, try to extract from the text
    if (!found && part.includes('pizza')) {
      itemType = 'pizza';
      itemName = part
        .replace(/(?:one|two|three|four|five|six|seven|eight|nine|ten|\d+)\s*/gi, '')
        .replace(/\b(?:small|medium|large|xlarge|extra large)\s*/gi, '')
        .trim()
        .split(' ')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
    } else if (!found) {
      // Generic fallback
      itemName = part
        .replace(/(?:one|two|three|four|five|six|seven|eight|nine|ten|\d+)\s*/gi, '')
        .replace(/\b(?:small|medium|large|xlarge)\s*/gi, '')
        .trim()
        .split(' ')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
    }
    
    if (itemName) {
      items.push({
        type: itemType,
        name: itemName,
        size,
        quantity,
      });
    }
  }
  
  return {
    items,
    totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
  };
}

/**
 * AI-powered order parser using external API (placeholder)
 * Integrate with OpenAI, Anthropic, or other AI service for better parsing
 */
export async function parseOrderWithAI(orderDescription: string): Promise<OrderSchema> {
  // TODO: Integrate with AI API for more accurate parsing
  // For now, fall back to rule-based parsing
  return parseOrder(orderDescription);
}
