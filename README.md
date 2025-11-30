# 🍕 PizzaTime CLI

An interactive command-line tool for ordering pizza from various delivery services right from your terminal.

## Features

- **Interactive CLI** - Beautiful, user-friendly prompts powered by @clack/prompts
- **Address Management** - Saves and remembers your delivery addresses
- **Smart Address Parsing** - Automatically breaks down addresses into components
- **Multiple Pizza Shops** - Easily switch between Domino's, Pizza Hut, and more
- **Natural Language Orders** - Describe your order in plain English
- **AI-Powered Parsing** - Automatically converts order descriptions into structured data
- **Extensible Architecture** - Easy to add new pizza shop integrations

## Installation

To install dependencies:

```bash
bun install
```

## Usage

Simply run:

```bash
pizzatime
```

Or:

```bash
bun run index.ts
```

### Example Order Flow

1. **Launch the CLI**
   ```bash
   pizzatime
   ```

2. **Select or enter your delivery address**
   - If you've ordered before, confirm your saved address
   - Otherwise, enter a new address

3. **Choose your pizza shop**
   - Select from available shops (Domino's, Pizza Hut, etc.)

4. **Describe your order**
   - Example: "Two large cheese pizzas and a 2 liter of Coke"
   - Example: "One large pepperoni pizza, one medium hawaiian, and breadsticks"

5. **Confirm and submit**
   - Review the parsed order
   - Confirm to place your order

## Project Structure

```
pizzatime/
├── index.ts                 # Main CLI entry point
├── src/
│   ├── types.ts            # TypeScript type definitions
│   ├── utils/
│   │   ├── address.ts      # Address parsing and formatting
│   │   ├── config.ts       # Configuration management
│   │   └── orderParser.ts  # Natural language order parsing
│   └── integrations/
│       ├── manifest.ts     # Available pizza shops registry
│       ├── index.ts        # Integration loader
│       ├── dominos.ts      # Domino's API integration
│       └── pizzahut.ts     # Pizza Hut API integration
```

## How It Works

### 8-Step User Flow

1. **Launch** - User enters `pizzatime` in terminal
2. **Welcome** - Display welcome message and check for saved addresses
3. **Address Selection** - User selects/enters delivery address
4. **Shop Selection** - User chooses pizza delivery service
5. **API Loading** - Load the selected shop's API integration
6. **Order Description** - User describes their order in natural language
7. **Order Parsing** - AI/NLP converts description to structured schema
8. **Order Submission** - Submit order through the shop's API

## Adding New Pizza Shops

To add a new pizza shop integration:

1. **Create an API class** in `src/integrations/`:

```typescript
// src/integrations/papajohns.ts
import type { PizzaShopAPI, AddressParts, LocationResult, MenuItem, OrderSchema, OrderResult } from '../types';

export class PapaJohnsAPI implements PizzaShopAPI {
  name = "Papa John's";

  async searchLocation(address: AddressParts): Promise<LocationResult> {
    // Implement location search
  }

  async getMenu(locationId: string): Promise<MenuItem[]> {
    // Implement menu fetching
  }

  async submitOrder(order: OrderSchema, locationId: string, address: AddressParts): Promise<OrderResult> {
    // Implement order submission
  }
}
```

2. **Register in the manifest** (`src/integrations/manifest.ts`):

```typescript
export const PIZZA_SHOPS: PizzaShop[] = [
  // ... existing shops
  {
    id: 'papajohns',
    name: 'papajohns',
    displayName: "Papa John's",
    enabled: true,
  },
];
```

3. **Add to the loader** (`src/integrations/index.ts`):

```typescript
import { PapaJohnsAPI } from './papajohns';

export function loadShopAPI(shopId: string): PizzaShopAPI {
  switch (shopId) {
    // ... existing cases
    case 'papajohns':
      return new PapaJohnsAPI();
    default:
      throw new Error(`Unknown pizza shop: ${shopId}`);
  }
}
```

## Configuration

Configuration is stored using the `conf` package in:
- **macOS**: `~/Library/Preferences/pizzatime-nodejs/`
- **Linux**: `~/.config/pizzatime-nodejs/`
- **Windows**: `%APPDATA%\pizzatime-nodejs\Config`

Stored data includes:
- Delivery addresses
- Last used address
- Payment methods (future feature)

## Development

### Tech Stack

- **Runtime**: Bun
- **Language**: TypeScript
- **CLI Framework**: @clack/prompts
- **Config Storage**: conf
- **Styling**: chalk

### Order Parser

The order parser (`src/utils/orderParser.ts`) uses pattern matching and keyword extraction to convert natural language into structured order schemas. 

For production use, consider integrating with:
- OpenAI GPT API
- Anthropic Claude API
- Google PaLM API

Example integration point in `src/utils/orderParser.ts`:

```typescript
export async function parseOrderWithAI(orderDescription: string): Promise<OrderSchema> {
  // TODO: Integrate with AI API
  // const response = await openai.chat.completions.create({...});
  return parseOrder(orderDescription);
}
```

## Future Enhancements

- [ ] Credit card storage and management
- [ ] Order history tracking
- [ ] Favorite orders
- [ ] Price estimation before ordering
- [ ] Real-time order tracking
- [ ] Multiple delivery addresses
- [ ] Group ordering / splitting bills
- [ ] Dietary restrictions and allergies tracking
- [ ] Integration with more pizza chains
- [ ] Web dashboard for order history

---

**Enjoy your pizza! 🍕**

