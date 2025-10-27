# numbeo-api-node
Numbeo API Example – Retrieve Cost of Living for a City

A Node.js application that fetches and displays cost of living prices for any city using the Numbeo API. Prices are displayed in a formatted table, organized by category (Markets first, then Restaurants, then other categories).

## Features

- Fetch real-time cost of living data from Numbeo API
- Display prices in a well-formatted CLI table
- Organized by category: Markets → Restaurants → Other categories
- Shows average, minimum, and maximum prices
- Support for any city and country
- Easy command-line interface

## Prerequisites

- Node.js (v14 or higher)
- Numbeo API key (get one from [https://www.numbeo.com/common/api.jsp](https://www.numbeo.com/common/api.jsp))

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd numbeo-api-node
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file from the example:
```bash
cp .env.example .env
```

4. Add your Numbeo API key to the `.env` file:
```
NUMBEO_API_KEY=your_api_key_here
```

## Usage

### Basic Usage (with defaults)

Run the application with default values (San Francisco, CA, United States):

```bash
npm start
```

or

```bash
node index.js
```

### Specify City and Country

Provide city and country as command-line arguments:

```bash
node index.js "San Francisco, CA" "United States"
```

```bash
node index.js "London" "United Kingdom"
```

```bash
node index.js "Tokyo" "Japan"
```

```bash
node index.js "Berlin" "Germany"
```

## Example Output

```
================================================================================
Cost of Living Prices for San Francisco, CA, United States
================================================================================

┌────────────────────┬────────────────────────────────────────┬───────────────┬───────────────┬───────────────┐
│ Category           │ Item                                   │ Average Price │ Min Price     │ Max Price     │
├────────────────────┼────────────────────────────────────────┼───────────────┼───────────────┼───────────────┤
│ Markets            │ Milk (regular), (1 liter)              │ 2.50 USD      │ 1.50 USD      │ 3.50 USD      │
│                    │ Loaf of Fresh White Bread (500g)       │ 4.00 USD      │ 2.50 USD      │ 6.00 USD      │
│                    │ Rice (white), (1kg)                    │ 5.25 USD      │ 3.00 USD      │ 8.00 USD      │
├────────────────────┼────────────────────────────────────────┼───────────────┼───────────────┼───────────────┤
│ Restaurants        │ Meal, Inexpensive Restaurant           │ 25.00 USD     │ 15.00 USD     │ 35.00 USD     │
│                    │ Meal for 2 People, Mid-range Rest...   │ 100.00 USD    │ 60.00 USD     │ 150.00 USD    │
│                    │ McMeal at McDonalds (or Equivalent)    │ 12.00 USD     │ 10.00 USD     │ 15.00 USD     │
└────────────────────┴────────────────────────────────────────┴───────────────┴───────────────┴───────────────┘

--------------------------------------------------------------------------------
Summary Information:
Total Items: 53
Currency: USD
Data Contributors: 2847 (last 12 months)
Month Last Update: 10/2024
--------------------------------------------------------------------------------
```

## API Reference

The application uses the Numbeo API endpoint:

```
GET https://www.numbeo.com/api/city_prices
```

**Parameters:**
- `city` - City name (e.g., "San Francisco, CA")
- `country` - Country name (e.g., "United States")
- `api_key` - Your Numbeo API key

## Project Structure

```
numbeo-api-node/
├── index.js           # Main application file
├── package.json       # Project dependencies and scripts
├── .env.example       # Example environment variables file
├── .gitignore         # Git ignore file
└── README.md          # This file
```

## Dependencies

- **axios** - HTTP client for making API requests
- **cli-table3** - Beautiful CLI tables for displaying data
- **dotenv** - Load environment variables from .env file

## Error Handling

The application includes comprehensive error handling for:
- Missing API key
- Network errors
- Invalid city/country names
- API rate limits
- Invalid API responses

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Resources

- [Numbeo API Documentation](https://www.numbeo.com/common/api.jsp)
- [Get Numbeo API Key](https://www.numbeo.com/common/api.jsp)
