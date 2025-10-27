require('dotenv').config();
const axios = require('axios');
const Table = require('cli-table3');

// Configuration
const NUMBEO_API_BASE_URL = 'https://www.numbeo.com/api';
const API_KEY = process.env.NUMBEO_API_KEY;

/**
 * Fetch city prices from Numbeo API
 * @param {string} city - City name (e.g., "San Francisco, CA")
 * @param {string} country - Country name (e.g., "United States")
 * @returns {Promise<Object>} API response data
 */
async function fetchCityPrices(city, country) {
  try {
    const response = await axios.get(`${NUMBEO_API_BASE_URL}/city_prices`, {
      params: {
        city: city,
        country: country,
        api_key: API_KEY
      }
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(`API Error: ${error.response.status} - ${error.response.data.message || error.response.statusText}`);
    } else if (error.request) {
      throw new Error('Network Error: No response received from Numbeo API');
    } else {
      throw new Error(`Error: ${error.message}`);
    }
  }
}

/**
 * Categorize and sort prices by category priority
 * @param {Array} prices - Array of price objects
 * @returns {Array} Sorted array of prices
 */
function categorizePrices(prices) {
  // Define category priority
  const categoryPriority = {
    'Markets': 1,
    'Restaurants': 2
  };

  return prices.sort((a, b) => {
    const categoryA = a.item_name.split(',')[0].trim();
    const categoryB = b.item_name.split(',')[0].trim();

    const priorityA = categoryPriority[categoryA] || 999;
    const priorityB = categoryPriority[categoryB] || 999;

    // First sort by priority
    if (priorityA !== priorityB) {
      return priorityA - priorityB;
    }

    // Then sort alphabetically by category name
    if (categoryA !== categoryB) {
      return categoryA.localeCompare(categoryB);
    }

    // Finally sort by item name
    return a.item_name.localeCompare(b.item_name);
  });
}

/**
 * Display prices in a formatted table
 * @param {Object} data - API response data
 * @param {string} city - City name
 * @param {string} country - Country name
 */
function displayPricesTable(data, city, country) {
  console.log('\n' + '='.repeat(80));
  console.log(`Cost of Living Prices for ${city}, ${country}`);
  console.log('='.repeat(80) + '\n');

  if (!data.prices || data.prices.length === 0) {
    console.log('No price data available for this location.');
    return;
  }

  // Sort prices by category
  const sortedPrices = categorizePrices(data.prices);

  // Create table
  const table = new Table({
    head: ['Category', 'Item', 'Average Price', 'Min Price', 'Max Price'],
    colWidths: [20, 40, 15, 15, 15],
    style: {
      head: ['cyan', 'bold'],
      border: ['grey']
    },
    wordWrap: true
  });

  // Add rows to table
  let currentCategory = '';
  sortedPrices.forEach(price => {
    // Extract category from item_name (format: "Category, Item description")
    const parts = price.item_name.split(',');
    const category = parts[0].trim();
    const item = parts.slice(1).join(',').trim();

    // Only show category name for the first item in each category
    const categoryDisplay = category !== currentCategory ? category : '';
    currentCategory = category;

    table.push([
      categoryDisplay,
      item,
      `${price.average_price.toFixed(2)} ${data.currency_code || ''}`,
      price.lowest_price ? `${price.lowest_price.toFixed(2)} ${data.currency_code || ''}` : 'N/A',
      price.highest_price ? `${price.highest_price.toFixed(2)} ${data.currency_code || ''}` : 'N/A'
    ]);
  });

  console.log(table.toString());

  // Display summary information
  console.log('\n' + '-'.repeat(80));
  console.log('Summary Information:');
  console.log(`Total Items: ${data.prices.length}`);
  console.log(`Currency: ${data.currency_code || 'N/A'}`);
  console.log(`Data Contributors: ${data.contributors_12months || 'N/A'} (last 12 months)`);
  console.log(`Month Last Update: ${data.monthLastUpdate || 'N/A'}`);
  console.log('-'.repeat(80) + '\n');
}

/**
 * Main function
 */
async function main() {
  // Get city and country from command line arguments or use defaults
  const args = process.argv.slice(2);
  let city, country;

  if (args.length >= 2) {
    city = args[0];
    country = args[1];
  } else {
    // Default values
    city = 'San Francisco, CA';
    country = 'United States';
    console.log('No city and country specified. Using defaults.');
    console.log(`Usage: node index.js "City Name" "Country Name"`);
    console.log(`Example: node index.js "San Francisco, CA" "United States"\n`);
  }

  // Validate API key
  if (!API_KEY) {
    console.error('Error: NUMBEO_API_KEY not found in environment variables.');
    console.error('Please create a .env file with your API key or set the environment variable.');
    console.error('Example: NUMBEO_API_KEY=your_api_key_here');
    process.exit(1);
  }

  try {
    console.log(`Fetching prices for ${city}, ${country}...`);
    const data = await fetchCityPrices(city, country);
    displayPricesTable(data, city, country);
  } catch (error) {
    console.error(`\nError: ${error.message}`);
    process.exit(1);
  }
}

// Run the application
if (require.main === module) {
  main();
}

module.exports = { fetchCityPrices, categorizePrices, displayPricesTable };
