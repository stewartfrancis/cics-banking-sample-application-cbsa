/* eslint-disable no-unused-vars */
const fs = require('fs').promises;
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const CUSTOMERS_FILE = path.join(DATA_DIR, 'customers.json');
const ACCOUNTS_FILE = path.join(DATA_DIR, 'accounts.json');

/**
 * Ensure data directory exists
 */
async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (error) {
    // Directory already exists
  }
}

/**
 * Load data from a JSON file
 * @param {string} filename - Path to the file
 * @returns {Promise<Object>} - Parsed JSON data
 * @throws {Error} - If file doesn't exist
 */
async function loadData(filename) {
  const data = await fs.readFile(filename, 'utf8');
  return JSON.parse(data);
}

/**
 * Save data to a JSON file
 * @param {string} filename - Path to the file
 * @param {Object} data - Data to save
 */
async function saveData(filename, data) {
  await ensureDataDir();
  await fs.writeFile(filename, JSON.stringify(data, null, 2), 'utf8');
}

/**
 * Load all customers
 * @returns {Promise<Object>} - Map of customer ID to customer object
 */
async function loadCustomers() {
  try {
    return await loadData(CUSTOMERS_FILE);
  } catch (error) {
    // Initialize with empty data if file doesn't exist
    await saveCustomers({});
    return {};
  }
}

/**
 * Save all customers
 * @param {Object} customers - Map of customer ID to customer object
 */
async function saveCustomers(customers) {
  return saveData(CUSTOMERS_FILE, customers);
}

/**
 * Load all accounts
 * @returns {Promise<Object>} - Map of account ID to account object
 */
async function loadAccounts() {
  try {
    return await loadData(ACCOUNTS_FILE);
  } catch (error) {
    // Initialize with empty data if file doesn't exist
    await saveAccounts({});
    return {};
  }
}

/**
 * Save all accounts
 * @param {Object} accounts - Map of account ID to account object
 */
async function saveAccounts(accounts) {
  return saveData(ACCOUNTS_FILE, accounts);
}

/**
 * Get next customer ID
 * @returns {Promise<number>} - Next available customer ID
 */
async function getNextCustomerId() {
  const customers = await loadCustomers();
  const ids = Object.keys(customers).map(id => parseInt(id, 10));
  return ids.length > 0 ? Math.max(...ids) + 1 : 1000;
}

/**
 * Get next account ID
 * @returns {Promise<number>} - Next available account ID
 */
async function getNextAccountId() {
  const accounts = await loadAccounts();
  const ids = Object.keys(accounts).map(id => parseInt(id, 10));
  return ids.length > 0 ? Math.max(...ids) + 1 : 5000;
}

module.exports = {
  loadCustomers,
  saveCustomers,
  loadAccounts,
  saveAccounts,
  getNextCustomerId,
  getNextAccountId,
};

// Made with Bob
